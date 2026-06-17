type Series = {
  no: string;
  title: string;
  scene: string;
  edition: string;
  status: "預售中" | "Founders 50" | "倒數中";
  image: string;
};

const items: Series[] = [
  {
    no: "Series 01",
    title: "OUTWORK EVERYONE",
    scene: "健身房 / 自律者書房",
    edition: "首發限量 30 件",
    status: "預售中",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&h=1000&q=80",
  },
  {
    no: "Series 02",
    title: "MINDSET IS THE EDGE",
    scene: "創業者書房 / 工作室",
    edition: "首發限量 40 件",
    status: "Founders 50",
    image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=800&h=1000&q=80",
  },
  {
    no: "Series 03",
    title: "BUILT DIFFERENT",
    scene: "街頭文化 / 球鞋牆",
    edition: "首發限量 30 件",
    status: "倒數中",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&h=1000&q=80",
  },
];

export default function ExhibitionsSection() {
  return (
    <section id="exhibitions" className="container-x pb-[clamp(64px,10vh,140px)]">
      <div className="flex items-end justify-between gap-6 mb-12">
        <div>
          <p className="eyebrow-zh opacity-60">首發三系列</p>
          <h2 className="fluid-display-lg mt-4 max-w-[18ch] leading-[1.05]">
            100 件。<br />沒了就沒了。
          </h2>
        </div>
        <a
          href="#collection"
          className="group hidden md:inline-flex items-center gap-3 text-[14px] font-semibold whitespace-nowrap pb-3"
        >
          <span className="underline underline-offset-[6px] decoration-line group-hover:decoration-ink">
            看全系列
          </span>
          <span className="arrow-shift">→</span>
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-14">
        {items.map((x) => (
          <a key={x.title} href="#" className="group block">
            <div className="card-img relative bg-white shadow-[0_1px_0_rgba(0,0,0,0.04),0_10px_28px_-12px_rgba(34,34,34,0.18),0_30px_60px_-22px_rgba(34,34,34,0.16)] overflow-hidden">
              <div className="relative w-full" style={{ aspectRatio: "4 / 5" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={x.image}
                  alt={x.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-ink text-[11px] font-semibold tracking-widest px-2.5 py-1">
                  {x.no}
                </div>
                <div className="absolute top-3 right-3 bg-ink text-white text-[11px] font-semibold tracking-widest px-2.5 py-1">
                  {x.status}
                </div>
              </div>
            </div>
            <div className="mt-5 flex items-baseline justify-between gap-4">
              <h3 className="fluid-display-sm leading-tight">{x.title}</h3>
              <span className="arrow-shift opacity-60 group-hover:opacity-100">→</span>
            </div>
            <p className="mt-2 text-[15px] text-ink-soft">
              <span className="font-semibold text-ink">{x.scene}</span>
              <span className="mx-2 opacity-40">·</span>
              {x.edition}
            </p>
          </a>
        ))}
      </div>

      <div className="md:hidden mt-10">
        <a
          href="#collection"
          className="group inline-flex items-center gap-3 text-[14px] font-semibold"
        >
          <span className="underline underline-offset-[6px] decoration-line">
            看全系列
          </span>
          <span className="arrow-shift">→</span>
        </a>
      </div>
    </section>
  );
}
