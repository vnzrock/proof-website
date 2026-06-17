export default function IntroBlock() {
  return (
    <section className="container-x py-[clamp(64px,10vh,160px)]">
      <div className="grid grid-cols-12 gap-y-10 lg:gap-x-10">
        <p className="eyebrow-zh col-span-12 lg:col-span-3 opacity-60">
          主敘事
        </p>
        <h2 className="fluid-display-md col-span-12 lg:col-span-9 max-w-[22ch] leading-[1.15]">
          掛上去之前,它是作品;掛上去之後,它是你。
        </h2>
        <div className="lg:col-start-4 col-span-12 lg:col-span-7 text-[17px] leading-[1.85] text-ink-soft mt-2">
          <p>
            PROOF. 不做大量現貨。每一件由台灣藝術家小批量出件,職人手工裱框、實木邊條、無酸卡紙、抗反光面板。首發限量 100,每件背面手寫編號。
          </p>
          <p className="mt-6">
            從你下單那天起,它才開始被做出來。5/13 開賣、5/30 出貨——17 天,我們把它做對。你拿到的不是「庫存第幾號」,是 100 件裡的其中一件。
          </p>
          <a
            href="#about"
            className="group inline-flex items-center gap-3 mt-10 font-semibold text-ink"
          >
            <span className="underline underline-offset-[6px] decoration-line group-hover:decoration-ink">
              為什麼要等 17 天
            </span>
            <span className="arrow-shift">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
