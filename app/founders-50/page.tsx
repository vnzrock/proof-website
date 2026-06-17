import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Countdown from "@/components/Countdown";
import Poster from "@/components/Poster";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Founders 50 — PROOF.",
  description:
    "Founders 50 不是優惠包,是入場順序。前 50 個下單的人:編號 #001–#050、Founders 海報筒、編號保證卡、金屬書籤。5/13 12:00 開放。",
};

const LAUNCH = "2026-05-13T12:00:00+08:00";

const KIT = [
  {
    no: "01",
    t: "編號 #001–#050",
    d: "背面手寫編號 + 裱框完成日期戳。50 個編號,50 個進場順序——不是抽籤,先到先得。",
  },
  {
    no: "02",
    t: "PROOF. Founders 海報筒",
    d: "限量、僅此一波。深綠色磨砂金屬蓋 + 內襯防潮紙 + 雷射雕刻 PROOF. 字樣。",
  },
  {
    no: "03",
    t: "編號保證卡",
    d: "卡片正面:你的編號 + 系列 + 藝術家簽名印。背面:作品規格、保養守則、補件聯絡方式。",
  },
  {
    no: "04",
    t: "FOR THOSE WHO DARE. 金屬書籤",
    d: "黃銅蝕刻、霧面處理、4×100mm。第 51 個人之後就沒了——這套組之後不會再有。",
  },
];

// fake-but-believable allocation status for visual storytelling
const TAKEN = new Set([1, 2, 5, 7, 11, 14, 18, 22, 29, 33, 41, 47]);

export default function FoundersPage() {
  return (
    <main>
      <Header />

      {/* hero with big 50 + countdown */}
      <section className="context-dark relative overflow-hidden">
        <div className="container-x pt-[128px] md:pt-[160px] pb-[clamp(80px,12vh,180px)] grid grid-cols-12 gap-y-12 lg:gap-x-10 items-center">
          <div className="col-span-12 lg:col-span-7">
            <p className="eyebrow opacity-70 fade-up">PROOF. FOUNDERS 50</p>
            <h1 className="fluid-display-xl mt-6 fade-up delay-1 leading-[0.92] max-w-[16ch]">
              不是優惠包,<br />是入場順序。
            </h1>
            <p className="mt-8 text-[18px] md:text-[20px] leading-[1.7] text-white/80 max-w-[48ch] fade-up delay-2">
              前 50 個下單的人,享 Founders 入場價(9 折),拿到的會是編號 #001–#050,背面手寫、日期戳印。不是因為便宜你才來,是因為你來得早,我們替你留位。
            </p>

            <div className="mt-12 fade-up delay-3">
              <p className="text-[12px] tracking-widish font-semibold opacity-70 mb-5">
                距 5/13 12:00 開放
              </p>
              <Countdown
                target={LAUNCH}
                size="lg"
                doneLabel="Founders 50 開放中"
              />
            </div>

            <div className="mt-10 flex flex-wrap gap-4 fade-up delay-3">
              <a href="#kit" className="btn-pill on-dark text-white border-white">
                看套組內容
                <svg className="arrow-shift" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a href="/" className="text-[14px] font-semibold underline underline-offset-[6px] decoration-white/30 hover:decoration-white transition-colors self-center">
                設提醒,鎖名單
              </a>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5 fade-up delay-2">
            <div className="aspect-[4/5] w-full max-w-[440px] mx-auto shadow-2xl">
              <Poster
                scheme="ink"
                slogan="FOUNDERS 50"
                bigNumber="50"
                topLeft="PROOF."
                topRight="#001 – #050"
                bottomLeft="9 折 + 海報筒"
                bottomRight="FOR THOSE WHO DARE."
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4 套組組成 */}
      <section id="kit" className="container-x py-[clamp(80px,12vh,160px)]">
        <p className="eyebrow-zh opacity-60">套組組成</p>
        <h2 className="fluid-display-lg mt-4 max-w-[16ch] leading-[1.05]">
          你拿到的,不只是一張畫。
        </h2>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
          {KIT.map((k) => (
            <div key={k.no} className="flex gap-6 border-t border-line pt-8">
              <div className="font-display font-bold text-[44px] leading-none tracking-tighter2 text-ink/85">
                {k.no}
              </div>
              <div>
                <h3 className="fluid-display-sm leading-[1.2]">{k.t}</h3>
                <p className="mt-3 text-[15px] leading-[1.85] text-ink-soft max-w-[42ch]">
                  {k.d}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9 折宣告 — bone band */}
      <section className="context-bone">
        <div className="container-x py-[clamp(80px,12vh,160px)] grid grid-cols-12 gap-y-10 lg:gap-x-10">
          <div className="col-span-12 lg:col-span-5">
            <p className="eyebrow-zh opacity-60">關於 9 折</p>
            <h2 className="fluid-display-md mt-4 leading-[1.1] max-w-[14ch]">
              9 折不是優惠。是給先到場的人的禮貌。
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-7 text-[17px] leading-[1.9] text-ink-soft">
            <p>
              PROOF. 不打折。但 Founders 50 是例外——我們不寫「現省 NT$500」這種句子,因為**這不是折扣戰**。
            </p>
            <p className="mt-6">
              下單越早,編號越前。 9 折是給你的時間溢價(早起 / 設提醒 / 跨平台搶單)的回報,不是價格的妥協。第 51 個人進來的時候,拿到的還是一樣的好作品——但拿不到 Founders 50 的身份。
            </p>
            <p className="mt-6 font-semibold text-ink">
              這是順序問題,不是折扣問題。
            </p>
          </div>
        </div>
      </section>

      {/* 50 編號 grid */}
      <section className="container-x py-[clamp(80px,12vh,160px)]">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <p className="eyebrow-zh opacity-60">50 個編號</p>
            <h2 className="fluid-display-lg mt-4 max-w-[16ch] leading-[1.05]">
              #001 只有一個。<br />會是你嗎?
            </h2>
          </div>
          <div className="flex items-center gap-6 text-[12px] tracking-widish font-semibold">
            <span className="inline-flex items-center gap-2">
              <span className="w-3 h-3 border border-ink bg-white" />
              開放中
            </span>
            <span className="inline-flex items-center gap-2 opacity-60">
              <span className="w-3 h-3 border border-ink bg-ink" />
              已被鎖定
            </span>
          </div>
        </div>

        <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 sm:gap-3">
          {Array.from({ length: 50 }, (_, i) => {
            const n = i + 1;
            const taken = TAKEN.has(n);
            return (
              <div
                key={n}
                className={`aspect-square border border-ink flex flex-col items-center justify-center transition-colors cursor-pointer ${
                  taken
                    ? "bg-ink text-white"
                    : "bg-white text-ink hover:bg-ink hover:text-white"
                }`}
              >
                <span className="text-[10px] tracking-widish opacity-60">
                  #
                </span>
                <span className="font-display font-bold text-[16px] sm:text-[20px] leading-none tabular-nums">
                  {String(n).padStart(3, "0")}
                </span>
                <span className="text-[8px] tracking-widish opacity-70 mt-1">
                  {taken ? "RESERVED" : "OPEN"}
                </span>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-[12px] tracking-widish opacity-50">
          * 示意圖。實際開放狀態以 5/13 12:00 開賣為準。
        </p>
      </section>

      {/* CTA strip — dark */}
      <section className="context-dark">
        <div className="container-x py-[clamp(64px,10vh,140px)] flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
          <div>
            <p className="eyebrow opacity-70">5/13 12:00 開放</p>
            <h2 className="fluid-display-md mt-4 leading-[1.1] max-w-[18ch]">
              50 個編號,夠 50 個敢做夢的人。
            </h2>
            <p className="mt-5 text-[14px] tracking-widish opacity-70">
              第 51 個人進來,拿到的還是好作品——但拿不到 Founders 50 的身份。
            </p>
          </div>
          <a href="/" className="btn-pill on-dark text-white border-white self-start lg:self-end">
            設提醒 · 鎖名單
            <svg className="arrow-shift" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
