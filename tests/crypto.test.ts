import { describe, expect, it } from 'vitest';
import {
  generateSecureRoomCode,
  generateSecurePin,
  generateRoomKey,
  hashDirectorPinAsync,
  verifyDirectorPinHash,
  encryptEnvelope,
  decryptEnvelope,
  deriveRoomToken,
  timingSafeEqual,
} from '../src/core/crypto';

describe('crypto module', () => {
  it('generates high-entropy 9-char room codes (never STG101)', () => {
    const seen = new Set<string>();
    for (let i = 0; i < 40; i++) {
      const code = generateSecureRoomCode(9);
      expect(code).toMatch(/^[A-HJ-NP-Z2-9]{9}$/);
      expect(code).not.toBe('STG101');
      seen.add(code);
    }
    expect(seen.size).toBeGreaterThanOrEqual(38);
  });

  it('generates 6-digit CSPRNG PINs and hashes/verifies with PBKDF2', async () => {
    const pin = generateSecurePin();
    expect(pin).toMatch(/^\d{6}$/);
    const hash = await hashDirectorPinAsync('ROOM12345', pin);
    expect(hash.startsWith('pbkdf2$')).toBe(true);
    expect(await verifyDirectorPinHash('ROOM12345', pin, hash)).toBe(true);
    expect(await verifyDirectorPinHash('ROOM12345', '000000', hash)).toBe(false);
    expect(await verifyDirectorPinHash('OTHERROOM', pin, hash)).toBe(false);
  });

  it('round-trips AES-GCM + HMAC-SHA256 envelopes and rejects tampering/downgrade', async () => {
    const code = generateSecureRoomCode(9);
    const key = generateRoomKey();
    const otherKey = generateRoomKey();
    const payload = { lineId: 42, cue: 'Запуск занавеса', epoch: 7 };

    const env = await encryptEnvelope(code, key, payload) as Record<string, unknown>;
    expect(env.e2e).toBe(1);
    expect(env.iv).toBeTruthy();
    expect(env.ct).toBeTruthy();
    expect(env.mac).toBeTruthy();

    const dec = await decryptEnvelope<typeof payload>(code, key, env);
    expect(dec).toEqual(payload);

    // Wrong key rejected
    expect(await decryptEnvelope(code, otherKey, env)).toBeNull();

    // Tampered MAC rejected
    const badMac = { ...env, mac: 'AAAA' + String(env.mac).slice(4) };
    expect(await decryptEnvelope(code, key, badMac)).toBeNull();

    // Plaintext downgrade strictly rejected
    let rejectedReason = '';
    const plain = await decryptEnvelope(code, key, payload, (r) => { rejectedReason = r; });
    expect(plain).toBeNull();
    expect(rejectedReason).toBe('PLAINTEXT_DOWNGRADE_REJECTED');

    // Deterministic room token
    const t1 = await deriveRoomToken(code, key);
    const t2 = await deriveRoomToken(code, key);
    expect(t1).toBe(t2);
    expect(t1.length).toBeGreaterThanOrEqual(16);
    expect(timingSafeEqual(t1, t2)).toBe(true);
    expect(timingSafeEqual(t1, t1.slice(0, -1) + 'x')).toBe(false);
  });
});
