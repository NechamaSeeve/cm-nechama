import { NextRequest, NextResponse } from "next/server";
import supportedLocales from "./i18n/supportedLocales";
import { getToken } from "next-auth/jwt";

const defaultLocale = "en";
const pages = ["signup", "login", "terms-and-policy"];

export default async function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  const pathParts = url.pathname.split("/").filter(Boolean);

  if (pathParts[0] === "api" || pathParts[0]?.includes(".")) {
    return NextResponse.next();
  }

  if (pages.includes(pathParts[0]) && supportedLocales.includes(pathParts[1])) {
    url.pathname = `/${pathParts[1]}/${pathParts[0]}`;
    return NextResponse.redirect(url);
  }

  if (pathParts.length === 1 && pages.includes(pathParts[0])) {
    url.pathname = `/${defaultLocale}/${pathParts[0]}`;
    return NextResponse.redirect(url);
  }

  if (pathParts.length === 0) {
    url.pathname = `/${defaultLocale}`;
    return NextResponse.redirect(url);
  }

  const token = await getToken({ req, secret: process.env.AUTH_SECRET });

  const basePage = pathParts[1] ? pathParts[1] : pathParts[0];

  if (token && ["login", "signup"].includes(basePage)) {
    return NextResponse.redirect(new URL(`/${defaultLocale}`, req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/:path*"]
};
