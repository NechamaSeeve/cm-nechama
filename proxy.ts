import { NextRequest, NextResponse } from "next/server";
import supportedLocale from "./i18n/supportedLocales";

const supportedLocales = supportedLocale;
const defaultLocale = "en";
const pages = ["signup", "login"];

export default function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  const pathParts = url.pathname.split("/").filter(Boolean);

  if (!pages.includes(pathParts[0])) return NextResponse.next();

  const page = pathParts[0];
  const locale = pathParts[1];

  if (!locale || !supportedLocales.includes(locale)) {
    url.pathname = `/${defaultLocale}/${page}`;
    return NextResponse.rewrite(url);
  }

  if (supportedLocales.includes(locale)) {
    url.pathname = `/${locale}/${page}`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/signup/:path*", "/login/:path*"]
};
