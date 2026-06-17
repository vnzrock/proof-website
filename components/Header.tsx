"use client";

import { useEffect, useState } from "react";

const NAV = [
  { label: "全系列", href: "/#collection" },
  { label: "100 首發理念", href: "/about" },
  { label: "Founders 50", href: "/founders-50" },
  { label: "故事", href: "/stories" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[background,backdrop-filter,border-color] duration-500 ease-glide ${
          scrolled
            ? "bg-white/85 backdrop-blur-md border-b border-line"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="container-x flex items-center justify-between h-[72px] md:h-[88px]">
          <a href="/" aria-label="PROOF. 首頁" className="flex items-center gap-3 -my-2">
            <img
              src="/proof-logo.png"
              alt="PROOF. Art Store"
              className="h-[39px] md:h-[48px] w-auto"
              draggable={false}
            />
          </a>

          <nav className="hidden lg:flex items-center gap-9">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link text-[14px] font-medium tracking-[0.02em]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-5">
            <button
              type="button"
              className="text-[12px] font-semibold tracking-widish uppercase opacity-80 hover:opacity-100 transition-opacity"
              aria-label="切換語言"
            >
              中文 <span className="opacity-40">/ EN</span>
            </button>
            <a
              href="#exhibitions"
              className="text-[13px] font-semibold tracking-[0.02em] px-5 py-2.5 rounded-full bg-ink text-white hover:bg-black transition-colors"
            >
              5/13 設提醒
            </a>
          </div>

          <button
            type="button"
            className="lg:hidden w-10 h-10 grid place-items-center -mr-2"
            aria-label="開啟選單"
            onClick={() => setOpen(true)}
          >
            <span className="block w-6 h-[1.5px] bg-current relative before:content-[''] before:absolute before:-top-2 before:left-0 before:right-0 before:h-[1.5px] before:bg-current after:content-[''] after:absolute after:top-2 after:left-0 after:right-0 after:h-[1.5px] after:bg-current" />
          </button>
        </div>
      </header>

      <div className="mobile-menu" data-open={open}>
        <div className="container-x flex items-center justify-between h-[72px] md:h-[88px]">
          <img
            src="/proof-logo.png"
            alt="PROOF."
            className="h-[39px] w-auto invert"
            draggable={false}
          />
          <button
            type="button"
            className="w-10 h-10 grid place-items-center -mr-2"
            aria-label="關閉選單"
            onClick={() => setOpen(false)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <nav className="container-x flex-1 flex flex-col justify-center gap-7">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block fluid-display-md hover:opacity-60 transition-opacity"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#exhibitions"
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex items-center gap-3 text-[16px] font-semibold underline underline-offset-[6px] decoration-white/30"
          >
            5/13 12:00 設提醒 →
          </a>
        </nav>
        <div className="container-x pb-10 flex items-center justify-between text-[12px] opacity-70">
          <span>中文 / EN</span>
          <span>FOR THOSE WHO DARE.</span>
        </div>
      </div>
    </>
  );
}
