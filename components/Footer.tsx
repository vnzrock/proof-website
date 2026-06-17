const COLS = [
  {
    title: "預售流程",
    links: ["5/13 開賣", "5/30 出貨", "Founders 50 套組", "出貨延遲保障"],
  },
  {
    title: "全系列",
    links: ["Series 01 · 健身房", "Series 02 · 書房", "Series 03 · 街頭", "編號 #001–#100"],
  },
  {
    title: "關於 PROOF.",
    links: ["品牌主張", "合作藝術家", "裱框製程", "媒體聯絡"],
  },
  {
    title: "聯絡",
    links: ["LINE 客服", "Instagram", "EDM 訂閱", "Email"],
  },
];

export default function Footer() {
  return (
    <footer className="context-dark">
      <div
        className="border-b border-white/10 py-10 overflow-hidden select-none"
        aria-hidden
      >
        <div className="marquee fluid-display-lg whitespace-nowrap opacity-90">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="flex items-center gap-12">
              <span>FOR THOSE WHO DARE.</span>
              <span className="opacity-30">·</span>
              <span>100 件</span>
              <span className="opacity-30">·</span>
              <span>5/13 開賣</span>
              <span className="opacity-30">·</span>
              <span>PROOF.</span>
              <span className="opacity-30">·</span>
            </span>
          ))}
        </div>
      </div>

      <div className="container-x py-[clamp(56px,9vh,120px)] grid grid-cols-12 gap-y-12 lg:gap-x-10">
        <div className="col-span-12 lg:col-span-4">
          <a href="/" aria-label="PROOF. 首頁" className="inline-flex items-center mb-6">
            <img
              src="/proof-logo.png"
              alt="PROOF. Art Store"
              className="h-[48px] w-auto invert"
              draggable={false}
            />
          </a>
          <p className="text-[15px] text-white/70 max-w-[42ch] leading-[1.85]">
            PROOF. 不囤現貨。每件由台灣藝術家小批量出件,職人手工裱框,首發限量 100,每件背面手寫編號。
          </p>
          <p className="text-[13px] text-white/55 max-w-[42ch] leading-[1.75] mt-5">
            5/13 開賣 · 5/30 出貨 · 延遲超過 3 天全額退款,作品仍寄到你家。
          </p>
          <div className="mt-8 flex items-center gap-4">
            {[
              { l: "IG", a: "Instagram" },
              { l: "LINE", a: "LINE 官方帳號" },
              { l: "EDM", a: "電子報" },
            ].map((s) => (
              <a
                key={s.l}
                href="#"
                aria-label={s.a}
                className="px-4 h-10 inline-flex items-center justify-center rounded-full border border-white/20 hover:bg-white hover:text-ink transition-colors text-[12px] font-semibold tracking-widish"
              >
                {s.l}
              </a>
            ))}
          </div>
        </div>

        <div className="col-span-12 lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-6">
          {COLS.map((col) => (
            <div key={col.title}>
              <p className="eyebrow-zh opacity-60 mb-5">{col.title}</p>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-[14px] text-white/85 hover:text-white nav-link"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[12px] text-white/55">
          <p>© {new Date().getFullYear()} PROOF. Art Store · 由台灣藝術家小批量出件,職人手工裱框。</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><a href="#" className="hover:text-white">隱私權</a></li>
            <li><a href="#" className="hover:text-white">退換貨</a></li>
            <li><a href="#" className="hover:text-white">服務條款</a></li>
            <li><a href="#" className="hover:text-white">統編資訊</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
