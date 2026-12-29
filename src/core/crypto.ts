export interface DerivedRoomCrypto {
  aesKey: CryptoKey;
  hmacKey: CryptoKey;
  roomToken: string;
}

export interface EncryptedEnvelope {
  e2e: 1;
  v: 15;
  iv: string;
  ct: string;
  mac: string;
  token: string;
}

export function computeFnv1a32(str: string): string {
  let h = 2166136261;
  const s = String(str || '');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

export function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function bytesToB64Url(bytes: Uint8Array): string {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

export function b64UrlToBytes(b64url: string): Uint8Array {
  const s = String(b64url || '').replace(/-/g, '+').replace(/_/g, '/');
  const pad = s.length % 4 ? '='.repeat(4 - (s.length % 4)) : '';
  const bin = atob(s + pad);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

export function timingSafeEqual(a: string, b: string): boolean {
  const sa = String(a || '');
  const sb = String(b || '');
  const len = Math.max(sa.length, sb.length);
  let diff = sa.length ^ sb.length;
  for (let i = 0; i < len; i++) {
    diff |= (sa.charCodeAt(i) || 0) ^ (sb.charCodeAt(i) || 0);
  }
  return diff === 0;
}

function getWebCrypto(): Crypto | undefined {
  return typeof globalThis !== 'undefined' ? globalThis.crypto : undefined;
}

export function generateSecureRoomCode(len = 9): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const c = getWebCrypto();
  const bytes = new Uint8Array(len);
  if (c && typeof c.getRandomValues === 'function') {
    c.getRandomValues(bytes);
  } else {
    for (let i = 0; i < len; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  let s = '';
  for (let i = 0; i < len; i++) s += chars[bytes[i] % chars.length];
  return s;
}

export function generateSecurePin(): string {
  const c = getWebCrypto();
  const bytes = new Uint32Array(1);
  if (c && typeof c.getRandomValues === 'function') {
    c.getRandomValues(bytes);
  } else {
    bytes[0] = Math.floor(Math.random() * 900000);
  }
  return String(100000 + (bytes[0] % 900000));
}

export function generateRoomKey(): string {
  const bytes = new Uint8Array(32);
  const c = getWebCrypto();
  if (c && typeof c.getRandomValues === 'function') {
    c.getRandomValues(bytes);
  } else {
    for (let i = 0; i < 32; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  return bytesToB64Url(bytes);
}

export function legacyHashDirectorPin(code: string, pin: string): string {
  const p = String(pin || '').trim();
  if (!p) return '';
  return 'h_' + computeFnv1a32(`ss-dir:${String(code || '').toUpperCase()}:${p}`) + computeFnv1a32(`salt:${p}:${code}`);
}

export async function hashDirectorPinAsync(code: string, pin: string): Promise<string> {
  const p = String(pin || '').trim();
  if (!p) return '';
  const c = getWebCrypto();
  if (c && c.subtle) {
    try {
      const enc = new TextEncoder();
      const keyMat = await c.subtle.importKey('raw', enc.encode(p), 'PBKDF2', false, ['deriveBits']);
      const salt = enc.encode(`stagesync-pin-v15:${String(code || '').toUpperCase()}`);
      const bits = await c.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' }, keyMat, 256);
      return 'pbkdf2$' + bytesToHex(new Uint8Array(bits));
    } catch {
      // Fallback below only if subtle crypto throws
    }
  }
  return legacyHashDirectorPin(code, p);
}

export async function verifyDirectorPinHash(code: string, pin: string, expectedHash: string): Promise<boolean> {
  const exp = String(expectedHash || '');
  if (!exp) return true;
  const p = String(pin || '').trim();
  if (!p) return false;
  if (exp.startsWith('pbkdf2$')) {
    const got = await hashDirectorPinAsync(code, p);
    return timingSafeEqual(got, exp);
  }
  return timingSafeEqual(legacyHashDirectorPin(code, p), exp);
}

const roomCryptoCache = new Map<string, DerivedRoomCrypto>();

export async function deriveRoomCrypto(code: string, keyB64Url: string): Promise<DerivedRoomCrypto | null> {
  const k = String(keyB64Url || '').trim();
  const c = getWebCrypto();
  if (!k || !c || !c.subtle) return null;
  const cacheId = `${code}:${k}`;
  const cached = roomCryptoCache.get(cacheId);
  if (cached) return cached;
  try {
    const rawKey = b64UrlToBytes(k);
    const hkdfBase = await c.subtle.importKey('raw', rawKey as BufferSource, 'HKDF', false, ['deriveBits', 'deriveKey']);
    const salt = new TextEncoder().encode(`stagesync-e2e-v15:${String(code || '').toUpperCase()}`);
    const aesKey = await c.subtle.deriveKey(
      { name: 'HKDF', hash: 'SHA-256', salt, info: new TextEncoder().encode('aes-gcm') },
      hkdfBase,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
    const hmacKey = await c.subtle.deriveKey(
      { name: 'HKDF', hash: 'SHA-256', salt, info: new TextEncoder().encode('hmac-sha256') },
      hkdfBase,
      { name: 'HMAC', hash: 'SHA-256', length: 256 },
      false,
      ['sign', 'verify']
    );
    const tokBits = await c.subtle.deriveBits(
      { name: 'HKDF', hash: 'SHA-256', salt, info: new TextEncoder().encode('room-token') },
      hkdfBase,
      128
    );
    const bundle: DerivedRoomCrypto = {
      aesKey,
      hmacKey,
      roomToken: bytesToHex(new Uint8Array(tokBits)),
    };
    roomCryptoCache.set(cacheId, bundle);
    return bundle;
  } catch {
    return null;
  }
}

export async function encryptEnvelope(code: string, roomKey: string, obj: unknown): Promise<EncryptedEnvelope | unknown> {
  const c = getWebCrypto();
  if (!roomKey || !c || !c.subtle) return obj;
  const ctx = await deriveRoomCrypto(code, roomKey);
  if (!ctx) return obj;
  const iv = new Uint8Array(12);
  c.getRandomValues(iv);
  const plain = new TextEncoder().encode(typeof obj === 'string' ? obj : JSON.stringify(obj));
  const ctBuf = await c.subtle.encrypt({ name: 'AES-GCM', iv }, ctx.aesKey, plain);
  const ctBytes = new Uint8Array(ctBuf);
  const macInput = new Uint8Array(iv.length + ctBytes.length);
  macInput.set(iv, 0);
  macInput.set(ctBytes, iv.length);
  const macBuf = await c.subtle.sign('HMAC', ctx.hmacKey, macInput);
  return {
    e2e: 1,
    v: 15,
    iv: bytesToB64Url(iv),
    ct: bytesToB64Url(ctBytes),
    mac: bytesToB64Url(new Uint8Array(macBuf)),
    token: ctx.roomToken,
  };
}

export async function decryptEnvelope<T = Record<string, unknown>>(
  code: string,
  roomKey: string,
  rawOrObj: unknown,
  onReject?: (reason: string) => void
): Promise<T | null> {
  const env = typeof rawOrObj === 'string'
    ? (() => { try { return JSON.parse(rawOrObj); } catch { return null; } })()
    : rawOrObj;
  if (!env || typeof env !== 'object') return null;
  const rec = env as Record<string, unknown>;
  const c = getWebCrypto();
  const strictE2e = Boolean(roomKey && c && c.subtle);
  if (rec.e2e !== 1 || !rec.iv || !rec.ct) {
    if (strictE2e) {
      if (onReject) onReject('PLAINTEXT_DOWNGRADE_REJECTED');
      return null;
    }
    return rec as T;
  }
  if (!roomKey) return null;
  const ctx = await deriveRoomCrypto(code, roomKey);
  if (!ctx || !c || !c.subtle) return null;
  try {
    if (!rec.mac || typeof rec.mac !== 'string') {
      if (onReject) onReject('MISSING_HMAC');
      return null;
    }
    const iv = b64UrlToBytes(String(rec.iv));
    const ctBytes = b64UrlToBytes(String(rec.ct));
    const macInput = new Uint8Array(iv.length + ctBytes.length);
    macInput.set(iv, 0);
    macInput.set(ctBytes, iv.length);
    const okMac = await c.subtle.verify('HMAC', ctx.hmacKey, b64UrlToBytes(rec.mac) as BufferSource, macInput);
    if (!okMac) {
      if (onReject) onReject('BAD_HMAC');
      return null;
    }
    const plainBuf = await c.subtle.decrypt({ name: 'AES-GCM', iv: iv as BufferSource }, ctx.aesKey, ctBytes as BufferSource);
    return JSON.parse(new TextDecoder().decode(plainBuf)) as T;
  } catch {
    if (onReject) onReject('DECRYPT_FAILED');
    return null;
  }
}

export async function deriveRoomToken(code: string, roomKey: string): Promise<string> {
  if (roomKey) {
    const ctx = await deriveRoomCrypto(code, roomKey);
    if (ctx) return ctx.roomToken;
    return computeFnv1a32(`tok1:${code}:${roomKey}`) + computeFnv1a32(`tok2:${roomKey}:${code}`);
  }
  return computeFnv1a32(`fallback1:${code}`) + computeFnv1a32(`fallback2:${code}`);
}
