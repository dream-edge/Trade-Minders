import { type NextRequest } from 'next/server';
import { updateSession } from '@/lib/supabase/middleware';

export default async function proxy(request: NextRequest) {
    const response = await updateSession(request);

    // Simple check for /admin routes
    if (request.nextUrl.pathname.startsWith('/admin')) {
        const session = request.cookies.get('sb-sdakwujxklmtrivklcdx-auth-token');
        const adminSession = request.cookies.get('tm_admin_session');

        // Allow if either Supabase session OR our custom admin cookie exists
        if (!session && !adminSession) {
            return Response.redirect(new URL('/login', request.url));
        }
    }

    return response;
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * - public files
         */
        '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
    ],
};
