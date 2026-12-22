import {createHash, timingSafeEqual} from 'node:crypto';

// Admin access. The password lives in the ADMIN_PASSWORD env var. The browser gets a cookie
// holding a hash derived from it, never the password itself. With no ADMIN_PASSWORD set, admin is disabled.
export const ADMIN_COOKIE = 'pv_admin';

function sha256(value: string): Buffer {
 return createHash('sha256').update(value).digest();
}

export function adminTokenFor(password: string): string {
 return sha256('pv-admin:' + password).toString('hex');
}

export function passwordMatches(submitted: string, password: string): boolean {
 return timingSafeEqual(sha256(submitted), sha256(password));
}

export function isAdminCookie(value: string | undefined): boolean {
 const password = process.env.ADMIN_PASSWORD;
 if (!password || !value) return false;
 const expected = Buffer.from(adminTokenFor(password));
 const given = Buffer.from(value);
 return given.length === expected.length && timingSafeEqual(given, expected);
}
