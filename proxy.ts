import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import { db } from './db';
import { usersTable } from './db/schema';
import { eq } from 'drizzle-orm';

const isAdminRoute = createRouteMatcher(['/admin(.*)']);
const isDashboardRoute = createRouteMatcher(['/dashboard(.*)']);
const isArticleRoute = createRouteMatcher(['/admin/articles(.*)']);
const ALLOWED_ADMIN_IDS = ['user_3DUbGOnsj2vzdCDEfr86msi6wWo', 'user_3Gt2zpsdBU6e1vT7q7ejoDi3M30'];

export default clerkMiddleware(async (auth, req) => {
  const isDashboard = isDashboardRoute(req);
  const isAdmin = isAdminRoute(req);

  if (isAdmin || isDashboard) {
    const { userId } = await auth();
    
    // 1. Always allow super admin
    if (userId && ALLOWED_ADMIN_IDS.includes(userId)) return;

    // 2. If no user, redirect to home
    if (!userId) {
      return NextResponse.redirect(new URL('/', req.url));
    }

    // 3. Check DB for role
    const [user] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.clerkId, userId))
      .limit(1);

    if (!user) {
      return NextResponse.redirect(new URL('/', req.url));
    }

    // 4. Admin role has full access
    if (user.role === 'admin') return;

    // 5. Editor role access
    if (user.role === 'editor') {
      // Editor can access all dashboard routes
      if (isDashboard) return;
      // Editor can only access article routes in admin panel
      if (isAdmin && isArticleRoute(req)) return;
    }

    // Otherwise, redirect to home
    return NextResponse.redirect(new URL('/', req.url));
  }
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};