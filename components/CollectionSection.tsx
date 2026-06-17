"use client";

import { useState } from "react";

type Work = {
  title: string;
  year: number;
  medium: string;
  dimensions: string;
  price?: string;
  sold?: boolean;
  image: string;
};

const works: Work[] = [
  {
    title: "Spore Boy",
    year: 2026,
    medium: "Acrylic on canvas",
    dimensions: "108 × 108 cm",
    sold: true,
    image: "https://static.wixstatic.com/media/8f6195_5f4d952bbe194c0782a1324ab2a9cb27~mv2.jpg",
  },
  {
    title: "Spore Boy v2",
    year: 2024,
    medium: "Acrylic on canvas",
    dimensions: "127 × 127 cm",
    sold: true,
    image: "https://static.wixstatic.com/media/8f6195_a6083f7d74e54500ade4d881432e5865~mv2.jpg",
  },
  {
    title: "The THING",
    year: 2025,
    medium: "Acrylic on raw canvas",
    dimensions: "69 × 84 cm",
    price: "$4,500",
    image: "https://static.wixstatic.com/media/8f6195_2b023b9308984cc4b24b34bfa64965bf~mv2.png",
  },
  {
    title: "KAWORU (Views from an Orange Dream)",
    year: 2024,
    medium: "Acrylic on raw canvas",
    dimensions: "142 × 201 cm",
    sold: true,
    image: "https://static.wixstatic.com/media/8f6195_042cd3e735884c468daef240adaec159~mv2.png",
  },
  {
    title: "KAIZEN",
    year: 2023,
    medium: "Acrylic on raw canvas",
    dimensions: "48 × 48 in",
    sold: true,
    image: "https://static.wixstatic.com/media/8f6195_7fb351ddee7e4f75a542d9b804981c09~mv2.png",
  },
  {
    title: "Chaos",
    year: 2021,
    medium: "Acrylic & oil on raw canvas",
    dimensions: "35 × 45 in",
    price: "$7,500",
    image: "https://static.wixstatic.com/media/8f6195_9e48114917dd43729555865104733b62~mv2.png",
  },
  {
    title: "4-5-6",
    year: 2021,
    medium: "Acrylic & oil on raw canvas",
    dimensions: "29 × 41 in",
    price: "$5,500",
    image: "https://static.wixstatic.com/media/8f6195_3b1ef08d632a454a8664f4a2e1f62794~mv2.png",
  },
  {
    title: "BATMINTON",
    year: 2015,
    medium: "Acrylic on raw canvas",
    dimensions: "40 × 30 in",
    price: "$17,000",
    image: "https://static.wixstatic.com/media/8f6195_a5eed63134224fc296930dce09ffdfee~mv2.jpg",
  },
  {
    title: "The KING",
    year: 2017,
    medium: "Acrylic on raw canvas",
    dimensions: "22 × 31 in",
    sold: true,
    image: "https://static.wixstatic.com/media/8f6195_615139287c96475c8f2fd80a5cbcd3e5~mv2.png",
  },
  {
    title: "ORCA",
    year: 2016,
    medium: "Acrylic on raw canvas",
    dimensions: "16 × 20 in",
    sold: true,
    image: "https://static.wixstatic.com/media/8f6195_db563ffac0384f3fa02b20cbed218e00~mv2.jpg",
  },
  {
    title: "NUN",
    year: 2015,
    medium: "Acrylic on raw canvas",
    dimensions: "30 × 24 in",
    price: "$15,000",
    image: "https://static.wixstatic.com/media/8f6195_7b383276139b4b8bae50c21d2f3aef7f~mv2.png",
  },
  {
    title: "BUTCHER",
    year: 2015,
    medium: "Acrylic on raw canvas",
    dimensions: "36 × 24 in",
    price: "$15,000",
    image: "https://static.wixstatic.com/media/8f6195_4d53c47411964974b82c8bee41d3fac0~mv2.png",
  },
  {
    title: "MAGA",
    year: 2016,
    medium: "Acrylic on raw canvas",
    dimensions: "36 × 24 in",
    price: "$12,500",
    image: "https://static.wixstatic.com/media/8f6195_74e2b313e79842bebcceedd19c755606~mv2.png",
  },
  {
    title: "Untitled I",
    year: 2016,
    medium: "Acrylic and oil on raw canvas",
    dimensions: "36 × 24 in",
    sold: true,
    image: "https://static.wixstatic.com/media/8f6195_0c12f1eae46b4c42a38519c97ee31d06~mv2.png",
  },
  {
    title: "Untitled II",
    year: 2016,
    medium: "Acrylic and oil on raw canvas",
    dimensions: "36 × 24 in",
    sold: true,
    image: "https://static.wixstatic.com/media/8f6195_0bec7925f1ab44f79803bc235c2e3482~mv2.png",
  },
  {
    title: "Untitled III",
    year: 2016,
    medium: "Acrylic and oil on raw canvas",
    dimensions: "36 × 24 in",
    sold: true,
    image: "https://static.wixstatic.com/media/8f6195_a16cc3ea8fc84873a776ba6edcf0ef70~mv2.png",
  },
  {
    title: "Philip",
    year: 2014,
    medium: "Acrylic and oil on raw canvas",
    dimensions: "30 × 30 in",
    price: "$12,500",
    image: "https://static.wixstatic.com/media/8f6195_cdf3aea9edf343c4a4c6f00b4cc280c5~mv2.png",
  },
  {
    title: "Untitled",
    year: 2020,
    medium: "Acrylic and oil on raw canvas",
    dimensions: "36 × 24 in",
    sold: true,
    image: "https://static.wixstatic.com/media/8f6195_487cdf49d921445fb8538bbca82f0c13~mv2.jpg",
  },
];

const TAGS = ["全部", "在售", "已售出"];

export default function CollectionSection() {
  const [active, setActive] = useState("全部");

  const filtered = works.filter((w) => {
    if (active === "在售") return !w.sold;
    if (active === "已售出") return w.sold;
    return true;
  });

  return (
    <section id="collection" className="context-bone">
      <div className="container-x py-[clamp(80px,12vh,160px)]">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <div>
            <p className="eyebrow-zh opacity-60">原作收藏</p>
            <h2 className="fluid-display-lg mt-4 max-w-[20ch] leading-[1.05]">
              畫作全覽
            </h2>
          </div>
          <p className="text-[15px] leading-[1.7] text-ink-soft max-w-[44ch]">
            橫跨 2014–2026 的原作收藏，壓克力、油彩於生麻布上。每件作品均附證書，限量唯一。
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-10">
          {TAGS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setActive(t)}
              className={`px-4 py-2 rounded-full text-[13px] font-medium border transition-colors ${
                active === t
                  ? "bg-ink text-white border-ink"
                  : "bg-white text-ink border-line hover:border-ink"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {filtered.map((w) => (
            <a
              key={`${w.title}-${w.year}`}
              href="#"
              className="group block break-inside-avoid"
            >
              <div className="relative bg-white p-2 shadow-[0_1px_0_rgba(0,0,0,0.04),0_10px_28px_-12px_rgba(34,34,34,0.18),0_30px_60px_-22px_rgba(34,34,34,0.16)] transition-shadow group-hover:shadow-[0_1px_0_rgba(0,0,0,0.06),0_14px_36px_-10px_rgba(34,34,34,0.24),0_36px_72px_-20px_rgba(34,34,34,0.2)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={w.image}
                  alt={`${w.title}, ${w.year}`}
                  className="w-full h-auto block"
                  loading="lazy"
                />
                {w.sold && (
                  <div className="absolute top-4 right-4 bg-ink text-white text-[11px] font-semibold tracking-widest px-2.5 py-1">
                    SOLD
                  </div>
                )}
              </div>
              <div className="mt-3">
                <p className="text-[14px] font-semibold leading-snug">
                  {w.title}, {w.year}
                </p>
                <p className="text-[12px] text-ink-soft leading-snug mt-0.5">
                  {w.medium}
                </p>
                <p className="text-[12px] text-ink-soft leading-snug">
                  {w.dimensions}
                </p>
                <p className="text-[13px] font-semibold mt-1.5">
                  {w.sold ? (
                    <span className="text-ink-soft line-through">已售出</span>
                  ) : (
                    <span className="text-ink">{w.price}</span>
                  )}
                </p>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-14 flex flex-col sm:flex-row justify-center items-center gap-5">
          <a href="https://www.rslw.art/paintings" target="_blank" rel="noopener noreferrer" className="btn-pill">
            查看完整收藏
            <svg className="arrow-shift" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
