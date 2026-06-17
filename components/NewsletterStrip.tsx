"use client";

export default function NewsletterStrip() {
  return (
    <section className="border-y border-line">
      <div className="container-x py-[clamp(48px,8vh,96px)] grid grid-cols-12 gap-y-8 lg:gap-x-10 items-center">
        <div className="col-span-12 lg:col-span-6">
          <p className="eyebrow-zh opacity-60">別錯過編號</p>
          <h2 className="fluid-display-md mt-4 max-w-[20ch] leading-[1.15]">
            5/13 12:00 開賣。
            <br />
            設個提醒,別等到 #001 沒了才後悔。
          </h2>
        </div>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="col-span-12 lg:col-span-6 lg:pl-10"
        >
          <label htmlFor="email" className="sr-only">
            電子郵件
          </label>
          <div className="flex items-center border-b border-ink py-3 gap-4">
            <input
              id="email"
              type="email"
              required
              placeholder="your.email@proof.com"
              className="flex-1 bg-transparent outline-none text-[18px] placeholder:text-ink-soft/45"
            />
            <button
              type="submit"
              className="text-[13px] font-semibold tracking-widish uppercase whitespace-nowrap hover:opacity-60 transition-opacity"
            >
              鎖名單 →
            </button>
          </div>
          <p className="mt-4 text-[12px] text-ink-soft/80 max-w-[52ch] leading-[1.7]">
            訂閱即代表你願意收到 PROOF. 的預售通知與品牌訊息,隨時可退訂。我們不轉售名單、不發垃圾信。
          </p>
        </form>
      </div>
    </section>
  );
}
