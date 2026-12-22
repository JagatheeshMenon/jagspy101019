import {NextResponse, type NextRequest} from 'next/server';
import {ADMIN_COOKIE, adminTokenFor, passwordMatches} from '../../../lib/analytics/admin';

export async function POST(request: NextRequest) {
 const password = process.env.ADMIN_PASSWORD;
 const form = await request.formData();
 const submitted = String(form.get('password') ?? '');
 const redirectTo = (path: string) => NextResponse.redirect(new URL(path, request.url), 303);

 if (!password || !passwordMatches(submitted, password)) {
  return redirectTo('/admin?error=1');
 }
 const response = redirectTo('/#page-views');
 response.cookies.set(ADMIN_COOKIE, adminTokenFor(password), {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/',
  maxAge: 60 * 60 * 24 * 30,
 });
 return response;
}
