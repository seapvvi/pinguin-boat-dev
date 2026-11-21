import { hash, compare } from 'bcrypt';
import { prisma } from '@pinguin/db';
import { getConfig, refreshConfigFromEnv } from '@pinguin/config';

const BCRYPT_ROUNDS = 12;

/**
 * Password the stored hash was built from.
 *
 * The config is cached for the lifetime of the process, so the hash used to be
 * frozen at boot: editing OWNER_PASSWORD in .env left the api verifying
 * against the old value until someone restarted it. Keeping the source value
 * next to the hash lets us notice the change and rebuild it on the spot.
 */
let hashedFrom: string | null = null;

async function getStoredHash(): Promise<string | null> {
  const row = await prisma.ownerPassword.findFirst({ orderBy: { createdAt: 'desc' } });
  return row?.hash ?? null;
}

async function storeHash(hashValue: string): Promise<void> {
  await prisma.ownerPassword.deleteMany();
  await prisma.ownerPassword.create({ data: { hash: hashValue } });
}

/**
 * The hash the owner password must be checked against, kept in sync with the
 * configured value.
 *
 * The .env file is re-read on every call, so a password change takes effect
 * without restarting the api. The configured value is the source of truth: the
 * stored hash is rebuilt from it whenever the two disagree (which is what the
 * boot sequence already did, but only once).
 */
async function effectiveHash(force = false): Promise<string | null> {
  refreshConfigFromEnv();

  let password = "";
  try {
    password = getConfig().OWNER_PASSWORD;
  } catch {
    // The .env became invalid (a half-written file, a value too short…):
    // fall back to the stored hash instead of locking the owner out.
    password = "";
  }
  if (!password) return null;

  const existing = await getStoredHash();
  if (existing) {
    // The stored hash was built from this very password: no need to pay for
    // another bcrypt comparison.
    if (!force && hashedFrom === password) return existing;
    const match = await compare(password, existing);
    if (match) {
      hashedFrom = password;
      return existing;
    }
    console.log('[OWNER] Mot de passe modifié — mise à jour du hash');
  } else {
    console.log('[OWNER] Hash mot de passe owner initialisé');
  }

  const hashed = await hash(password, BCRYPT_ROUNDS);
  await storeHash(hashed);
  hashedFrom = password;
  return hashed;
}

export async function ensureOwnerPasswordHash(): Promise<void> {
  refreshConfigFromEnv();

  if (!getConfig().OWNER_PASSWORD) {
    console.warn('[OWNER] OWNER_PASSWORD non configuré');
    return;
  }

  await effectiveHash();
  console.log('[OWNER] Hash mot de passe owner à jour');
}

export async function verifyOwnerPassword(password: string): Promise<boolean> {
  const current = await effectiveHash();
  if (current) {
    if (await compare(password, current)) return true;
    // The stored hash may predate an edit of .env (another process replaced the
    // row, the api booted before the file was written…). Rebuild it from the
    // configured value and try once more before rejecting the owner.
    const rebuilt = await effectiveHash(true);
    return rebuilt ? compare(password, rebuilt) : false;
  }

  // The configuration is unusable (broken .env): fall back to whatever hash is
  // stored rather than refusing every password.
  const stored = await getStoredHash();
  return stored ? compare(password, stored) : false;
}
