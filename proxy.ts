import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const publicRoutes = ['/login']

export async function proxy(request: NextRequest) {

    // If route is public
    const path: string = request.nextUrl.pathname
    const isPublicRoute: boolean = publicRoutes.includes(path)

    // If route is public
    if (isPublicRoute) {
        return NextResponse.next()
    }

    // Extract auth cookie
    const cookieStore = await cookies()
    const authCookie: string | undefined = cookieStore.get('auth')?.value

    // If not authenticated
    if (!authCookie) {
        return NextResponse.redirect(new URL('/login', request.nextUrl))
    }

    return NextResponse.next()
}

export const config = {
    matcher: ["/((?!_next/static|_next/image|favicon.ico|logo.svg).*)"],
}