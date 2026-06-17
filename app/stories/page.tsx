"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useState, useMemo } from "react";

type Tag = "全部" | "製程" | "藝術家" | "編號制" | "主理人筆記";

type Story = {
  tag: Exclude<Tag, "全部">;
  title: string;
  excerpt: string;
  author: string;
  time: string;
  img: string;
};

const FEATURE = {
  tag: "PROOF. Film" as const,
  title: "17 天,我們替你磨好。",
  sub: "從藝術家工作室到你家牆上的每一道工序——首發限量 100 件的製作全紀錄。",
  time: "短片 · 14 分鐘",
  img: "https://images.unsplash.com/photo-1471666875520-c75081f42081?auto=format&fit=crop&w=2200&q=80",
};

const STORIES: Story[] = [
  {
    tag: "製程",
    title: "實木邊條、無酸卡紙、抗反光面板——一張畫怎麼被裱出來。",
    excerpt: "從卡紙裁切到角接合榫,我們拒絕熱熔膠,因為熱熔膠在台灣的濕度下兩年就鬆。",
    author: "PROOF. 製作筆記",
    time: "圖文 · 6 分鐘",
    img: "https://images.unsplash.com/photo-1581557991964-125469da3b8a?auto=format&fit=crop&w=1400&q=80",
  },
  {
    tag: "藝術家",
    title: "三位台灣藝術家,如何把「態度」畫進牆上。",
    excerpt: "三段獨立訪談,從凌晨三點的工作室到接案哲學——他們為什麼答應跟一個剛上線的品牌合作。",
    author: "PROOF. × 合作藝術家",
    time: "專訪 · 8 分鐘",
    img: "https://images.unsplash.com/photo-1502691876148-a84978e59af8?auto=format&fit=crop&w=1400&q=80",
  },
  {
    tag: "編號制",
    title: "為什麼一張畫要寫編號?——關於 #001 的意義。",
    excerpt: "編號不是行銷話術。它是「我們替你保留位置」的書面承諾,也是你拒絕量產的證物。",
    author: "PROOF. 主理人筆記",
    time: "短文 · 4 分鐘",
    img: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1400&q=80",
  },
  {
    tag: "製程",
    title: "為什麼我們不用熱熔膠——一個工廠師傅 30 年的話。",
    excerpt: "新竹合作廠的張師傅做裱框 30 年。他說熱熔膠是便宜的死路,木榫接合是貴的活路。",
    author: "PROOF. 製作筆記",
    time: "對話 · 5 分鐘",
    img: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=1400&q=80",
  },
  {
    tag: "主理人筆記",
    title: "100 件這個數字,我們算了三次才定下來。",
    excerpt: "為什麼不是 50?為什麼不是 200?——背後是現金流、藝術家信任成本、首發口碑容錯率的三向角力。",
    author: "Vincent · PROOF. 主理人",
    time: "長文 · 9 分鐘",
    img: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=1400&q=80",
  },
  {
    tag: "藝術家",
    title: "她不接量產案,但她接了 PROOF.——為什麼。",
    excerpt: "Sara 在台北做插畫八年。Etsy 月銷四位數的時候,她拒絕了 Threadless 的合作。但 PROOF. 的合約她簽了。",
    author: "PROOF. × Sara",
    time: "專訪 · 7 分鐘",
    img: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=1400&q=80",
  },
  {
    tag: "製程",
    title: "抗反光面板測試:我們把樣品放在 10 種光源下拍照。",
    excerpt: "陽光直射 / 工作室冷白光 / 健身房日光燈 / 書房暖黃光——一張表告訴你哪種光最殺反光。",
    author: "PROOF. 製作筆記",
    time: "資料 · 4 分鐘",
    img: "https://images.unsplash.com/photo-1577720580479-7d839d829c73?auto=format&fit=crop&w=1400&q=80",
  },
  {
    tag: "編號制",
    title: "如果 #017 被買走了,我可以指定要 #018 嗎?——關於分配規則。",
    excerpt: "Founders 50 按下單時間順序分配,先到先得,不開放指定。原因不是「我們嚴格」,是「不讓花錢可以跳隊」。",
    author: "PROOF. 主理人筆記",
    time: "短文 · 3 分鐘",
    img: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1400&q=80",
  },
  {
    tag: "主理人筆記",
    title: "為什麼 PROOF. 沒有「療癒」「精緻」「為您打造」這種詞。",
    excerpt: "品牌語氣是濾鏡,濾掉一半的人,留下另一半同類。我們不討好,因為討好就會失焦。",
    author: "Vincent · PROOF. 主理人",
    time: "長文 · 8 分鐘",
    img: "https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=1400&q=80",
  },
];

const TAGS: Tag[] = ["全部", "製程", "藝術家", "編號制", "主理人筆記"];

export default function StoriesPage() {
  const [active, setActive] = useState<Tag>("全部");

  const list = useMemo(
    () => (active === "全部" ? STORIES : STORIES.filter((s) => s.tag === active)),
    [active],
  );

  return (
    <main>
      <Header />

      <section className="pt-[112px] md:pt-[140px] pb-[clamp(48px,8vh,96px)] container-x">
        <p className="eyebrow opacity-70 fade-up">PROOF. STORIES</p>
        <h1 className="fluid-display-xl mt-6 fade-up delay-1 max-w-[20ch] leading-[0.96]">
          製程、藝術家、<br />編號制。
        </h1>
        <p className="mt-8 text-[18px] md:text-[20px] leading-[1.7] max-w-[52ch] opacity-80 fade-up delay-2">
          我們把過程攤開給你看——沒有「致力於」「為您打造」這種詞。所有文章由 PROOF. 團隊或合作藝術家親自寫,不外包,不潤稿。
        </p>

        {/* tabs */}
        <div className="mt-12 flex flex-wrap gap-2 fade-up delay-3">
          {TAGS.map((t) => {
            const on = t === active;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setActive(t)}
                className={`px-5 py-2.5 rounded-full text-[13px] font-medium border transition-colors ${
                  on
                    ? "bg-ink text-white border-ink"
                    : "bg-white text-ink border-line hover:border-ink"
                }`}
              >
                {t}
                {active === t && t !== "全部" && (
                  <span className="ml-2 opacity-60 text-[11px]">
                    {list.length}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Feature article */}
      {active === "全部" && (
        <section className="container-x pb-[clamp(64px,10vh,140px)]">
          <a href="#" className="group block">
            <div className="card-img relative aspect-[16/8] bg-line overflow-hidden">
              <img
                src={FEATURE.img}
                alt=""
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute inset-0 flex items-end p-6 md:p-10 lg:p-14 text-white">
                <div className="max-w-[60ch]">
                  <p className="eyebrow opacity-90">
                    {FEATURE.tag} · 製程紀錄
                  </p>
                  <h2 className="fluid-display-md mt-4 leading-[1.1]">
                    {FEATURE.title}
                  </h2>
                  <p className="mt-4 text-[16px] opacity-90 leading-[1.75]">
                    {FEATURE.sub}
                  </p>
                  <p className="mt-5 text-[12px] tracking-widish opacity-75">
                    {FEATURE.time}
                  </p>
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
        </section>
      )}

      {/* article grid */}
      <section className="container-x pb-[clamp(80px,12vh,160px)]">
        {list.length === 0 ? (
          <p className="text-center text-ink-soft py-20">
            這個分類目前還沒有文章。
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-14">
            {list.map((s) => (
              <a key={s.title} href="#" className="group block">
                <div className="card-img aspect-[4/3] bg-line">
                  <img
                    src={s.img}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="eyebrow-zh opacity-60 mt-5">{s.tag}</p>
                <h3 className="fluid-display-sm mt-3 max-w-[24ch] leading-[1.25] group-hover:opacity-70 transition-opacity">
                  {s.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-ink-soft max-w-[42ch]">
                  {s.excerpt}
                </p>
                <p className="mt-4 text-[13px] text-ink-soft">
                  {s.author}
                  <span className="opacity-40 mx-2">·</span>
                  {s.time}
                </p>
              </a>
            ))}
          </div>
        )}
      </section>

      {/* newsletter */}
      <section className="border-y border-line">
        <div className="container-x py-[clamp(48px,8vh,96px)] grid grid-cols-12 gap-y-8 lg:gap-x-10 items-center">
          <div className="col-span-12 lg:col-span-6">
            <p className="eyebrow-zh opacity-60">不錯過下一篇</p>
            <h2 className="fluid-display-md mt-4 max-w-[20ch] leading-[1.15]">
              每月一封,只寫值得寫的。
            </h2>
          </div>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="col-span-12 lg:col-span-6 lg:pl-10"
          >
            <label htmlFor="email-stories" className="sr-only">
              電子郵件
            </label>
            <div className="flex items-center border-b border-ink py-3 gap-4">
              <input
                id="email-stories"
                type="email"
                required
                placeholder="your.email@proof.com"
                className="flex-1 bg-transparent outline-none text-[18px] placeholder:text-ink-soft/45"
              />
              <button
                type="submit"
                className="text-[13px] font-semibold tracking-widish uppercase whitespace-nowrap hover:opacity-60 transition-opacity"
              >
                訂閱 →
              </button>
            </div>
            <p className="mt-4 text-[12px] text-ink-soft/80 max-w-[52ch] leading-[1.7]">
              訂閱即代表你願意收到 PROOF. 的故事與品牌訊息,隨時可退訂。
            </p>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  );
}
