import {NextResponse, type NextRequest} from 'next/server';
import {ADMIN_COOKIE, isAdminCookie} from '../../lib/analytics/admin';
import {recordVisit} from '../../lib/analytics/store';

// Records one page view. Location comes from Vercel's geo headers. Admin visits are not counted.
function header(value: string | null): string {
 if (!value) return '';
 try {
  return decodeURIComponent(value);
 } catch {
  return value;
 }
}

export async function POST(request: NextRequest) {
 if (isAdminCookie(request.cookies.get(ADMIN_COOKIE)?.value)) {
  return new NextResponse(null, {status: 204});
 }
 const ok = await recordVisit({
  city: header(request.headers.get('x-vercel-ip-city')),
  region: header(request.headers.get('x-vercel-ip-country-region')),
  country: header(request.headers.get('x-vercel-ip-country')),
  at: new Date().toISOString(),
 });
 return new NextResponse(null, {status: ok ? 204 : 503});
}
