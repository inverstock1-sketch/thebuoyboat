// The BuoyBoat "notify" function: sends a phone notification (web push) when someone gets a private message,
// and an email notice when that person has no phone with notifications on.
// Deploy in Supabase → Edge Functions → Deploy a new function → Via Editor, name it "notify", paste this file.
// Then in the function's Details turn OFF "Verify JWT" (this code checks who is signed in by itself).
// Optional email: add the secrets RESEND_API_KEY and EMAIL_FROM (see README).
import { createClient } from "jsr:@supabase/supabase-js@2";

const SITE = "https://thebuoyboat.com";
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });

function serviceKey(): string {
  const k = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (k) return k;
  try {
    const all = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}");
    return all.default || Object.values(all)[0] as string || "";
  } catch { return ""; }
}
const db = createClient(Deno.env.get("SUPABASE_URL")!, serviceKey(), { auth: { persistSession: false } });

// ---------- Web Push (RFC 8291 encryption + RFC 8292 VAPID), plain Web Crypto, no extra packages ----------
const enc = new TextEncoder();
const b64u = (b: Uint8Array) => btoa(String.fromCharCode(...b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64u = (s: string) => {
  const p = s.replace(/-/g, "+").replace(/_/g, "/");
  return Uint8Array.from(atob(p + "===".slice((p.length + 3) % 4)), (c) => c.charCodeAt(0));
};
const cat = (...a: Uint8Array[]) => {
  const out = new Uint8Array(a.reduce((n, x) => n + x.length, 0));
  let o = 0;
  for (const x of a) { out.set(x, o); o += x.length; }
  return out;
};
async function hmac(key: Uint8Array, data: Uint8Array) {
  const k = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", k, data));
}

export async function encryptPayload(p256dh: string, authSecret: string, payload: Uint8Array) {
  const uaPublic = unb64u(p256dh), auth = unb64u(authSecret);
  const uaKey = await crypto.subtle.importKey("raw", uaPublic, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const eph = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]) as CryptoKeyPair;
  const asPublic = new Uint8Array(await crypto.subtle.exportKey("raw", eph.publicKey));
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: uaKey }, eph.privateKey, 256));
  const prkKey = await hmac(auth, shared);
  const ikm = await hmac(prkKey, cat(enc.encode("WebPush: info\0"), uaPublic, asPublic, new Uint8Array([1])));
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const prk = await hmac(salt, ikm);
  const cek = (await hmac(prk, enc.encode("Content-Encoding: aes128gcm\0\x01"))).slice(0, 16);
  const nonce = (await hmac(prk, enc.encode("Content-Encoding: nonce\0\x01"))).slice(0, 12);
  const aes = await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["encrypt"]);
  const sealed = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, aes, cat(payload, new Uint8Array([2]))));
  const header = new Uint8Array(21);
  header.set(salt, 0);
  new DataView(header.buffer).setUint32(16, 4096);
  header[20] = 65;
  return cat(header, asPublic, sealed);
}

export async function vapidHeader(endpoint: string, publicKey: string, privateJwk: JsonWebKey) {
  const key = await crypto.subtle.importKey("jwk", privateJwk, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const head = b64u(enc.encode(JSON.stringify({ typ: "JWT", alg: "ES256" })));
  const claims = b64u(enc.encode(JSON.stringify({
    aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: SITE,
  })));
  const sig = new Uint8Array(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, enc.encode(head + "." + claims)));
  return `vapid t=${head}.${claims}.${b64u(sig)}, k=${publicKey}`;
}

type Keys = { public_key: string; private_jwk: JsonWebKey };
let cachedKeys: Keys | null = null;
async function vapidKeys(): Promise<Keys> {
  if (cachedKeys) return cachedKeys;
  const got = await db.from("push_config").select("public_key, private_jwk").eq("id", 1).maybeSingle();
  if (got.error) throw got.error;
  if (got.data) return (cachedKeys = got.data as Keys);
  const pair = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]) as CryptoKeyPair;
  const row = {
    id: 1,
    public_key: b64u(new Uint8Array(await crypto.subtle.exportKey("raw", pair.publicKey))),
    private_jwk: await crypto.subtle.exportKey("jwk", pair.privateKey),
  };
  await db.from("push_config").upsert(row, { onConflict: "id", ignoreDuplicates: true });
  const again = await db.from("push_config").select("public_key, private_jwk").eq("id", 1).single();
  if (again.error) throw again.error;
  return (cachedKeys = again.data as Keys);
}

type Sub = { endpoint: string; p256dh: string; auth: string; lang: string };
// Only known browser push providers. Match the registration-side policy in tbb02_notify.sql.
export function approvedPushEndpoint(endpoint: unknown): endpoint is string {
  if (typeof endpoint !== "string" || endpoint.length < 20 || endpoint.length > 1000) return false;
  if (!/^https:\/\/(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|web\.push\.apple\.com|[a-z0-9-]+\.notify\.windows\.com)\/[^\s#]+$/.test(endpoint) || endpoint.includes("\\")) return false;
  try {
    const u = new URL(endpoint);
    return u.protocol === "https:" && !u.port && !u.username && !u.password && !u.hash;
  } catch { return false; }
}
export async function readLimitedJson(req: Request, maxBytes = 2048): Promise<Record<string, unknown> | null> {
  const len = req.headers.get("content-length");
  if (len !== null && (!/^\d+$/.test(len) || Number(len) > maxBytes)) return null;
  if (!req.body) return null;
  const reader = req.body.getReader();
  const parts: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const {done,value} = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) { await reader.cancel(); return null; }
      parts.push(value);
    }
    const input = JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(cat(...parts)));
    return input && typeof input === "object" && !Array.isArray(input) ? input : null;
  } catch { return null; }
  finally { reader.releaseLock(); }
}
async function pushTo(sub: Sub, data: unknown): Promise<boolean> {
  if (!approvedPushEndpoint(sub.endpoint)) return false;
  try {
    const k = await vapidKeys();
    const body = await encryptPayload(sub.p256dh, sub.auth, enc.encode(JSON.stringify(data)));
    const r = await fetch(sub.endpoint, {
      method: "POST", redirect: "error", signal: AbortSignal.timeout(6000),
      headers: {
        Authorization: await vapidHeader(sub.endpoint, k.public_key, k.private_jwk),
        "Content-Encoding": "aes128gcm", "Content-Type": "application/octet-stream",
        TTL: "86400", Urgency: "high",
      },
      body,
    });
    await r.body?.cancel();
    if (r.status === 404 || r.status === 410) {
      // This phone turned notifications off or the app was removed: forget it.
      await db.from("push_subscriptions").delete().eq("endpoint", sub.endpoint);
    }
    return r.ok;
  } catch (e) {
    console.error("push delivery failed");
    return false;
  }
}

// ---------- Texts ----------
const TX = {
  es: { phone: "📞 Te compartió su teléfono", offer: "💰 Oferta", newMsg: "Nuevo mensaje", test: "✅ Las notificaciones funcionan",
    testBody: "Así te avisaremos cuando te escriban en The BuoyBoat.", subj: (n: string) => `${n} te escribió en The BuoyBoat`,
    about: "Sobre", reply: "Responder en The BuoyBoat", foot: "Recibes este aviso porque tienes cuenta en The BuoyBoat. Puedes apagar los avisos por email en My BuoyBoat → Notificaciones." },
  en: { phone: "📞 Shared their phone with you", offer: "💰 Offer", newMsg: "New message", test: "✅ Notifications are working",
    testBody: "This is how we'll let you know when someone writes to you on The BuoyBoat.", subj: (n: string) => `${n} sent you a message on The BuoyBoat`,
    about: "About", reply: "Reply on The BuoyBoat", foot: "You get this notice because you have a The BuoyBoat account. You can turn off email notices in My BuoyBoat → Notifications." },
};
const L = (l?: string) => (l === "en" ? TX.en : TX.es);
const clip = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1) + "…" : s);
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
function preview(kind: string, body: string, l?: string) {
  if (kind === "phone") return L(l).phone;
  if (kind === "offer") return `${L(l).offer}: ${body}`;
  return clip(body.replace(/\s+/g, " ").trim(), 140);
}

async function sendEmail(to: string, lang: string, from: string, item: string, text: string, url: string) {
  const key = Deno.env.get("RESEND_API_KEY");
  if (!key || !to) return false;
  const t = L(lang);
  const html = `<div style="font-family:Arial,sans-serif;max-width:520px;margin:auto;color:#0B2540">
<p style="font-size:20px;font-weight:bold;margin:0 0 4px">The <span style="color:#E8590C">BuoyBoat</span></p>
<p style="font-size:16px"><b>${esc(t.subj(from))}</b></p>
${item ? `<p style="color:#555;margin:0 0 8px">${t.about}: ${esc(item)}</p>` : ""}
<blockquote style="margin:0 0 18px;padding:12px 14px;background:#EEF3F8;border-radius:10px">${esc(text)}</blockquote>
<p><a href="${url}" style="background:#E8590C;color:#fff;text-decoration:none;padding:12px 18px;border-radius:999px;font-weight:bold;display:inline-block">${t.reply}</a></p>
<p style="color:#888;font-size:12px;margin-top:24px">${t.foot}</p></div>`;
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST", redirect: "error", signal: AbortSignal.timeout(6000),
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: Deno.env.get("EMAIL_FROM") || "The BuoyBoat <avisos@thebuoyboat.com>",
      to: [to], subject: t.subj(from),
      text: `${t.subj(from)}\n${item ? t.about + ": " + item + "\n" : ""}\n${text}\n\n${t.reply}: ${url}\n\n${t.foot}`,
      html,
    }),
  });
  if (!r.ok) console.error("email delivery failed", r.status);
  await r.body?.cancel();
  return r.ok;
}

// ---------- Requests ----------
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "method" }, 405);
  try {
    const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
    const who = token ? await db.auth.getUser(token) : null;
    const user = who?.data?.user;
    if (!user) return json({ error: "sign_in" }, 401);
    const input = await readLimitedJson(req);
    if (!input) return json({ error: "invalid_body" }, 400);

    if (input.action === "key") return json({ key: (await vapidKeys()).public_key });

    if (input.action === "test") {
      // Atomic database gate; fail closed if test-only migration is not installed.
      const gate = await db.rpc("claim_notify_test", { p_user: user.id });
      if (gate.error) return json({ error: "test_unavailable" }, 503);
      if (gate.data !== true) return json({ error: "rate_limited" }, 429);
      const subs = await db.from("push_subscriptions").select("endpoint,p256dh,auth,lang").eq("user_id", user.id);
      if (subs.error) return json({ error: "test_unavailable" }, 503);
      let sent = 0;
      for (const s of subs.data || []) {
        if (await pushTo(s, { title: L(s.lang).test, body: L(s.lang).testBody, url: "/", tag: "test" })) sent++;
      }
      return json({ sent });
    }

    if (input.action === "message") {
      const id = input.id;
      if (typeof id !== "number" || !Number.isSafeInteger(id) || id <= 0) return json({ error: "id" }, 400);
      // Claim the message: only its sender, only once, only within 10 minutes of sending.
      const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
      const claim = await db.from("messages").update({ notified_at: new Date().toISOString() })
        .eq("id", id).eq("sender_id", user.id).is("notified_at", null).gte("created_at", since)
        .select("id, conversation_id, sender_id, kind, body").maybeSingle();
      if (claim.error || !claim.data) return json({ sent: 0 });
      const m = claim.data;
      const c = (await db.from("conversations").select("*").eq("id", m.conversation_id).single()).data;
      if (!c || (m.sender_id !== c.buyer_id && m.sender_id !== c.seller_id)) return json({ sent: 0 });
      const toId = m.sender_id === c.buyer_id ? c.seller_id : c.buyer_id;
      const fromName = clip((m.sender_id === c.buyer_id ? c.buyer_name : c.seller_name) || "The BuoyBoat", 60);
      const url = `/?chat=${c.id}`;

      const subs = await db.from("push_subscriptions").select("endpoint,p256dh,auth,lang").eq("user_id", toId);
      let sent = 0;
      for (const s of subs.data || []) {
        const ok = await pushTo(s, {
          title: `✉️ ${fromName}`,
          body: (c.item_title ? clip(c.item_title, 60) + "\n" : "") + preview(m.kind, m.body, s.lang),
          url, tag: `conv-${c.id}`,
        });
        if (ok) sent++;
      }

      // Email notice only when no phone got the notification.
      let emailed = false;
      if (!sent && Deno.env.get("RESEND_API_KEY")) {
        const prefs = (await db.from("notify_prefs").select("email_on, lang").eq("user_id", toId).maybeSingle()).data;
        if (!prefs || prefs.email_on) {
          const last = (await db.from("notify_email_log").select("sent_at").eq("conversation_id", c.id).eq("user_id", toId).maybeSingle()).data;
          if (!last || Date.now() - new Date(last.sent_at).getTime() > 30 * 60 * 1000) {
            const u = (await db.auth.admin.getUserById(toId)).data?.user;
            const lang = prefs?.lang || "es";
            if (u?.email) {
              emailed = await sendEmail(u.email, lang, fromName, c.item_title || "", preview(m.kind, m.body, lang), SITE + url);
              if (emailed) await db.from("notify_email_log").upsert({ conversation_id: c.id, user_id: toId, sent_at: new Date().toISOString() });
            }
          }
        }
      }
      return json({ sent, emailed });
    }
    return json({ error: "action" }, 400);
  } catch (e) {
    console.error("notification request failed");
    return json({ error: "server" }, 500);
  }
});
