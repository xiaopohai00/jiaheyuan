import { NextRequest, NextResponse } from "next/server";

const SECRET = process.env.ADMIN_SECRET ?? "wpc18912";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // 登录页本身放行
  if (pathname === "/admin/login") return NextResponse.next();

  // /admin/* 需要 cookie
  if (pathname.startsWith("/admin")) {
    const authed = req.cookies.get("admin")?.value;
    if (authed !== SECRET) {
      const url = req.nextUrl.clone();
      url.pathname = "/admin/login";
      url.search = "";
      return NextResponse.redirect(url);
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
