const stories = [
  {
    tag: "製程",
    title: "實木邊條、無酸卡紙、抗反光面板——一件畫怎麼被裱出來。",
    author: "PROOF. 製作筆記",
    time: "圖文 · 6 分鐘",
    img: "https://images.unsplash.com/photo-1581557991964-125469da3b8a?auto=format&fit=crop&w=1400&q=80",
  },
  {
    tag: "藝術家",
    title: "三位台灣藝術家,如何把態度畫進牆上。",
    author: "PROOF. × 合作藝術家",
    time: "專訪 · 8 分鐘",
    img: "https://images.unsplash.com/photo-1502691876148-a84978e59af8?auto=format&fit=crop&w=1400&q=80",
  },
  {
    tag: "編號制",
    title: "為什麼一張畫要寫編號?——關於 #001 的意義。",
    author: "PROOF. 主理人筆記",
    time: "短文 · 4 分鐘",
    img: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1400&q=80",
  },
];

const FEATURE = {
  tag: "PROOF. Film",
  title: "17 天,我們替你磨好。",
  sub: "從藝術家工作室到你家牆上的每一道工序——首發限量 100 件的製作全紀錄。",
  img: "https://images.unsplash.com/photo-1471666875520-c75081f42081?auto=format&fit=crop&w=2200&q=80",
};

export default function StoriesSection() {
  return (
    <section id="stories" className="container-x py-[clamp(80px,12vh,160px)]">
      <div className="flex items-end justify-between gap-6 mb-12">
        <div>
          <p className="eyebrow-zh opacity-60">PROOF. 故事</p>
          <h2 className="fluid-display-lg mt-4 max-w-[18ch] leading-[1.05]">
            等 17 天,值。
          </h2>
        </div>
        <a href="#stories" className="group hidden md:inline-flex items-center gap-3 text-[14px] font-semibold pb-3">
          <span className="underline underline-offset-[6px] decoration-line group-hover:decoration-ink">
            所有故事
          </span>
          <span className="arrow-shift">→</span>
        </a>
      </div>

      <a href="#" className="group block mb-14">
        <div className="card-img relative aspect-[16/8] bg-line overflow-hidden">
          <img src={FEATURE.img} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute inset-0 flex items-end p-6 md:p-10 lg:p-14 text-white">
            <div>
              <p className="eyebrow opacity-90">{FEATURE.tag} · 製程紀錄</p>
              <h3 className="fluid-display-md mt-4 max-w-[20ch] leading-[1.1]">{FEATURE.title}</h3>
              <p className="mt-4 text-[16px] opacity-90 max-w-[44ch] leading-[1.75]">{FEATURE.sub}</p>
            </div>
          </div>
          <button
            type="button"
            aria-label="播放影片"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/95 text-ink grid place-items-center group-hover:scale-110 transition-transform duration-500 ease-glide"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        </div>
      </a>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-10">
        {stories.map((s) => (
          <a key={s.title} href="#" className="group block">
            <div className="card-img aspect-[4/3] bg-line">
              <img src={s.img} alt="" loading="lazy" className="w-full h-full object-cover" />
            </div>
            <p className="eyebrow-zh opacity-60 mt-5">{s.tag}</p>
            <h3 className="fluid-display-sm mt-3 max-w-[24ch] leading-[1.25] group-hover:opacity-70 transition-opacity">
              {s.title}
            </h3>
            <p className="mt-3 text-[13px] text-ink-soft">
              {s.author} <span className="opacity-40 mx-1">·</span> {s.time}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}
