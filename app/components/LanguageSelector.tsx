"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";

import supportedLocale from "../../i18n/supportedLocales";

export default function LanguageSelector() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const parts = pathname.split("/").filter(Boolean);
  const currentLocale = parts[0] === "login" || parts[0] === "signup" ? (parts[1] ?? "en") : (parts[0] ?? "en");
  const changeLocale = (locale: string) => {
    const newPath =
      parts[0] === "login" || parts[0] === "signup"
        ? `/${parts[0]}/${locale}`
        : `/${locale}/${parts.slice(1).join("/")}`;

    router.push(newPath);
    setOpen(false);
  };

  return (
    <div className='relative z-1000'>
      <button
        onClick={() => setOpen(!open)}
        className='border-secondary flex items-center gap-2 rounded border px-2 py-1 text-sm text-white uppercase hover:bg-white/10'
      >
        {currentLocale}
        <span className='font-xs'>▾</span>
      </button>

      {open && (
        <ul className='absolute right-0 z-1001 mt-1 w-16 rounded bg-white text-black shadow-lg'>
          {supportedLocale.map(locale => (
            <li
              key={locale}
              onClick={() => changeLocale(locale)}
              className='font-sm-med cursor-pointer rounded px-2 py-2 text-black uppercase hover:bg-gray-100'
            >
              {locale}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
