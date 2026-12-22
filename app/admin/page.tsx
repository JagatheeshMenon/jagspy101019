import type {Metadata} from 'next';
import {cookies} from 'next/headers';
import {redirect} from 'next/navigation';
import {ADMIN_COOKIE, isAdminCookie} from '../lib/analytics/admin';

export const metadata: Metadata = {title: 'Admin sign in', robots: {index: false, follow: false}};

export default async function AdminPage({searchParams}: {searchParams: Promise<{error?: string}>}) {
 const {error} = await searchParams;
 const store = await cookies();
 if (isAdminCookie(store.get(ADMIN_COOKIE)?.value)) redirect('/#page-views');

 return <main className="admin-login">
  <h1>Admin sign in</h1>
  <form method="post" action="/api/admin/login">
   <label htmlFor="password">Password</label>
   <input id="password" name="password" type="password" required autoComplete="current-password"/>
   <button type="submit">Sign in</button>
   {error && <p role="alert">Incorrect password.</p>}
  </form>
 </main>;
}
