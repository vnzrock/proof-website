export default function ArtLabSection() {
  return (
    <section id="about" className="context-dark">
      <div className="container-x py-[clamp(80px,12vh,180px)] grid grid-cols-12 gap-y-10 lg:gap-x-10 items-center">
        <div className="col-span-12 lg:col-span-6 order-2 lg:order-1">
          <div className="relative aspect-[5/6] bg-ink-soft overflow-hidden card-img">
            <img
              src="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=1600&q=80"
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="col-span-12 lg:col-span-5 lg:col-start-8 order-1 lg:order-2">
          <p className="eyebrow opacity-70">PROOF. Manifesto</p>
          <h2 className="fluid-display-lg mt-6 max-w-[14ch] leading-[1.05]">
            為什麼要等 17 天?
          </h2>
          <p className="mt-8 text-[17px] leading-[1.85] text-white/80 max-w-[44ch]">
            因為我們不打算讓你拿到一張「印好的紙」。每張畫由台灣合作藝術家小批量輸出,職人裱框、實木邊條、無酸卡紙、抗反光面板。從你下單那天起,它才開始被做出來。
          </p>
          <p className="mt-5 text-[17px] leading-[1.85] text-white/80 max-w-[44ch]">
            首發 100 件,每件背面手寫編號。萬一延遲超過 3 天,全額退款,作品仍寄到你家。不打太極、不寫小字。你願意等,我們就把它做對。
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#exhibitions" className="btn-pill on-dark text-white border-white">
              鎖編號 · 5/13
              <svg className="arrow-shift" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="#stories"
              className="text-[14px] font-semibold underline underline-offset-[6px] decoration-white/30 hover:decoration-white transition-colors self-center"
            >
              看裱框製程影片
            </a>
          </div>

          <ul className="mt-14 divide-y divide-white/10 border-t border-white/10">
            {[
              { n: "01", t: "Founders 50:不是優惠包,是入場順序", d: "5/13 12:00 開放 · 9 折 + 海報筒" },
              { n: "02", t: "編號 #001 只有一個。會是你嗎?", d: "前 50 名 · 背面手寫編號" },
              { n: "03", t: "5/30 出貨。延遲超過 3 天全額退款", d: "FOR THOSE WHO DARE." },
            ].map((row) => (
              <li key={row.n} className="py-5 flex items-center gap-6 group cursor-pointer">
                <span className="text-[12px] tracking-widish opacity-50 w-8">{row.n}</span>
                <span className="flex-1 text-[16px] font-semibold leading-snug">{row.t}</span>
                <span className="text-[12px] opacity-60 hidden sm:inline whitespace-nowrap">{row.d}</span>
                <span className="arrow-shift opacity-60 group-hover:opacity-100">→</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
