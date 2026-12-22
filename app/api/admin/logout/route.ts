import {NextResponse, type NextRequest} from 'next/server';
import {ADMIN_COOKIE} from '../../../lib/analytics/admin';

export async function POST(request: NextRequest) {
 const response = NextResponse.redirect(new URL('/', request.url), 303);
 response.cookies.delete(ADMIN_COOKIE);
 return response;
}
