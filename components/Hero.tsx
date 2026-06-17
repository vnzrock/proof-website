"use client";

import type { CSSProperties } from "react";

const PAINTINGS = [
  "https://static.wixstatic.com/media/8f6195_5f4d952bbe194c0782a1324ab2a9cb27~mv2.jpg",
  "https://static.wixstatic.com/media/8f6195_a6083f7d74e54500ade4d881432e5865~mv2.jpg",
  "https://static.wixstatic.com/media/8f6195_2b023b9308984cc4b24b34bfa64965bf~mv2.png",
  "https://static.wixstatic.com/media/8f6195_042cd3e735884c468daef240adaec159~mv2.png",
  "https://static.wixstatic.com/media/8f6195_7fb351ddee7e4f75a542d9b804981c09~mv2.png",
  "https://static.wixstatic.com/media/8f6195_9e48114917dd43729555865104733b62~mv2.png",
  "https://static.wixstatic.com/media/8f6195_3b1ef08d632a454a8664f4a2e1f62794~mv2.png",
  "https://static.wixstatic.com/media/8f6195_a5eed63134224fc296930dce09ffdfee~mv2.jpg",
  "https://static.wixstatic.com/media/8f6195_615139287c96475c8f2fd80a5cbcd3e5~mv2.png",
  "https://static.wixstatic.com/media/8f6195_db563ffac0384f3fa02b20cbed218e00~mv2.jpg",
  "https://static.wixstatic.com/media/8f6195_7b383276139b4b8bae50c21d2f3aef7f~mv2.png",
  "https://static.wixstatic.com/media/8f6195_4d53c47411964974b82c8bee41d3fac0~mv2.png",
  "https://static.wixstatic.com/media/8f6195_74e2b313e79842bebcceedd19c755606~mv2.png",
  "https://static.wixstatic.com/media/8f6195_0c12f1eae46b4c42a38519c97ee31d06~mv2.png",
  "https://static.wixstatic.com/media/8f6195_0bec7925f1ab44f79803bc235c2e3482~mv2.png",
  "https://static.wixstatic.com/media/8f6195_a16cc3ea8fc84873a776ba6edcf0ef70~mv2.png",
  "https://static.wixstatic.com/media/8f6195_cdf3aea9edf343c4a4c6f00b4cc280c5~mv2.png",
  "https://static.wixstatic.com/media/8f6195_487cdf49d921445fb8538bbca82f0c13~mv2.jpg",
];

const COUNT = 30;

export default function Hero() {
  const cards = Array.from({ length: COUNT }, (_, i) => ({
    image: PAINTINGS[i % PAINTINGS.length],
    angle: (360 / COUNT) * i,
    delay: (i % 10) * 0.12,
  }));

  return (
    <section className="relative w-full overflow-hidden bg-white text-ink h-[100svh] min-h-[680px]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="hero-scene">
          <div className="hero-floor" aria-hidden />
          <div className="hero-ring">
            {cards.map((c, i) => (
              <div
                key={i}
                className="hero-card"
                style={
                  {
                    "--a": `${c.angle}deg`,
                    "--d": `${c.delay}s`,
                  } as CSSProperties
                }
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.image}
                  alt=""
                  loading="eager"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none hero-vignette" />

      <div className="relative z-10 container-x h-full flex flex-col items-center justify-center text-center">
        <p className="eyebrow opacity-80 fade-up">PROOF. · 首發限量 100</p>
        <h1 className="fluid-display-xl mt-5 fade-up delay-1 max-w-[14ch]">
          FOR THOSE
          <br />
          WHO DARE.
        </h1>
        <p className="mt-7 text-[16px] md:text-[17px] font-tc text-ink leading-[1.7] max-w-[28ch] fade-up delay-2">
          100 件,一件一件裱。
          <br />
          17 天,我們替你磨好。
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center gap-5 fade-up delay-3">
          <a
            href="/#collection"
            className="group inline-flex items-center gap-3 text-[14px] font-semibold"
          >
            <span className="w-11 h-11 grid place-items-center rounded-full border border-ink group-hover:bg-ink group-hover:text-white transition-colors">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            鎖你的編號
          </a>
          <span className="hidden sm:inline-block w-px h-5 bg-ink/20" aria-hidden />
          <a
            href="/about"
            className="group inline-flex items-center gap-2 text-[14px] font-semibold underline underline-offset-[6px] decoration-ink/30 hover:decoration-ink transition-colors"
          >
            了解 100 首發理念
            <span className="arrow-shift">→</span>
          </a>
        </div>
        <p className="mt-6 text-[12px] tracking-widish opacity-60 fade-up delay-3">
          5/13 12:00 開賣 · 5/30 出貨 · 前 50 名 9 折 + 海報筒
        </p>
      </div>

      <a
        href="/stories"
        className="absolute top-[88px] left-4 sm:left-6 lg:left-10 z-20 inline-flex items-center gap-3 text-[12px] tracking-widish uppercase font-semibold whitespace-nowrap group"
      >
        <span className="w-7 h-7 grid place-items-center border border-ink group-hover:bg-ink group-hover:text-white transition-colors">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
        </span>
        故事
      </a>
      <a
        href="/founders-50"
        className="absolute top-[88px] right-4 sm:right-6 lg:right-10 z-20 inline-flex items-center gap-3 text-[12px] tracking-widish uppercase font-semibold whitespace-nowrap group"
      >
        Founders 50
        <span className="w-7 h-7 grid place-items-center border border-ink group-hover:bg-ink group-hover:text-white transition-colors">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
        </span>
      </a>
      <a
        href="/about"
        className="absolute bottom-8 left-4 sm:left-6 lg:left-10 z-20 inline-flex items-center gap-3 text-[12px] tracking-widish uppercase font-semibold whitespace-nowrap group"
      >
        <span className="w-7 h-7 grid place-items-center border border-ink group-hover:bg-ink group-hover:text-white transition-colors">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
        </span>
        100 首發理念
      </a>
      <a
        href="/#collection"
        className="absolute bottom-8 right-4 sm:right-6 lg:right-10 z-20 inline-flex items-center gap-3 text-[12px] tracking-widish uppercase font-semibold whitespace-nowrap group"
      >
        全系列
        <span className="w-7 h-7 grid place-items-center border border-ink group-hover:bg-ink group-hover:text-white transition-colors">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
        </span>
      </a>
    </section>
  );
}
