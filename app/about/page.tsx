import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "預售說明 · 為什麼要等 17 天 — PROOF.",
  description:
    "PROOF. 不囤現貨。每張畫由台灣藝術家小批量出件,職人手工裱框、實木邊條、無酸卡紙、抗反光面板。5/13 開賣,5/30 出貨。",
};

const STEPS = [
  {
    no: "01",
    t: "藝術家小批量輸出",
    d: "下單後通知合作藝術家,啟動該編號的印製排程。同一批不超過 10 件,讓每張色準都被人眼校過一次。",
  },
  {
    no: "02",
    t: "職人手工裱框",
    d: "全程台灣師傅人工裱框,實木邊條(非塑料線板),角接合榫拼接而非熱熔膠。",
  },
  {
    no: "03",
    t: "無酸卡紙 + 抗反光面板",
    d: "卡紙 pH 7.0–9.5、酸鹼穩定,長期不黃化;面板抗 90% 反光,在自然光下也看得清。",
  },
  {
    no: "04",
    t: "背面手寫編號 + 日期戳",
    d: "100 件每一件背面手寫 #001–#100,加蓋裱框完成日期戳。前 50 名 Founders 50 套組另寫日期。",
  },
  {
    no: "05",
    t: "防潮包材 + 海報筒 + 掛牆五金",
    d: "防潮袋 + 緩衝氣泡 + 紙箱三層;Founders 50 加贈品牌海報筒;掛牆螺絲與水平器一次到位。",
  },
  {
    no: "06",
    t: "5/30 統一出貨",
    d: "100 件同一批走 SF 黑貓 / 順豐到府。配送日大約 5/31–6/2,離島或山區加 1–2 天。",
  },
];

const TIMELINE = [
  { day: "D-DAY", label: "5/13 12:00 開賣", desc: "鎖編號,前 50 名走 Founders 入場價" },
  { day: "DAY 1–3", label: "藝術家完稿與打樣", desc: "色票校準、最終定稿、列印測試" },
  { day: "DAY 4–10", label: "小批量印製", desc: "每天每批不超過 10 件,人眼校色" },
  { day: "DAY 11–15", label: "職人裱框", desc: "實木邊條 + 無酸卡紙 + 抗反光面板" },
  { day: "DAY 16", label: "手寫編號 + 包裝", desc: "背面 #001–#100、日期戳、防潮包" },
  { day: "DAY 17", label: "5/30 出貨", desc: "100 件同批出,2-3 天到府" },
];

const PROMISES = [
  {
    big: "5/30",
    t: "準時出貨",
    d: "5/30 我們把貨交給物流。如果你 5/31 還沒收到取貨通知,代表延遲了——下一條接手。",
  },
  {
    big: "3 天",
    t: "延遲 3 天全額退款",
    d: "延遲超過 3 天:全額退款進你帳,作品照樣寄到你家。我們承擔成本,你只承擔耐心。",
  },
  {
    big: "$300",
    t: "延遲 7 天再補 credit",
    d: "如果再延遲超過 7 天,額外補 NT$300 PROOF. credit,下次任何商品都可用。不寫小字。",
  },
];

const FAQ = [
  {
    q: "為什麼 PROOF. 的畫比量產掛畫貴?",
    a: "因為你拿到的不是「庫存第幾號」。每件都是台灣藝術家原創 + 職人手工裱框 + 實木邊條 + 無酸卡紙 + 抗反光面板,小批量印製、人眼校色。同等規格的歐美藝術海報品牌價位在 NT$ 6,000–12,000,我們的價位定在 NT$ 4,800–5,200——不是便宜,是公平。",
  },
  {
    q: "為什麼不像 IKEA / momo 立刻發貨?",
    a: "因為我們不囤現貨。囤的代價是:每年印錯尺寸、印錯顏色、滯銷打折、丟到清倉。100 件預售制就是把「猜需求」這件事拿掉——下單那天起才開始做。你願意等,我們就把它做對。",
  },
  {
    q: "我可以指定編號嗎?例如要 #007 / #042?",
    a: "Founders 50(#001–#050)是按下單時間順序分配,先到先得,不開放指定。後 50 名(#051–#100)同樣按下單時間分配。指定編號的部分目前不開放——我們想保留入場順序這個機制,不讓它變成花錢就能跳隊。",
  },
  {
    q: "萬一收到時運送過程壞了怎麼辦?",
    a: "外箱有明顯壓損 / 玻璃破裂 / 邊條斷裂,請開箱當下拍照(含外箱),48 小時內 LINE OA 通報。我們無條件補件,從藝術家端重做一張同編號(背面會註明 v2 + 補件日期),全程不收費。",
  },
  {
    q: "可以退貨嗎?",
    a: "原則上不開放鑑賞期退貨——因為每件都是為你開印的,退回去我們無法二次銷售。商品瑕疵(色差超過合理範圍 / 裱框問題 / 邊條脫落)我們無條件補件或退款。",
  },
  {
    q: "海外可以買嗎?",
    a: "首發 100 件先服務台灣本島 + 離島。海外 wishlist 預計 8 月開放,日本 / 香港 / 新加坡優先。想被通知的話,設提醒填 email,我們會在開放當天寄信。",
  },
];

export default function AboutPage() {
  return (
    <main>
      <Header />

      <PageHero
        eyebrow="PROOF. PRE-SALE"
        title={<>為什麼<br />要等 17 天?</>}
        sub={<>因為我們不打算讓你拿到一張「印好的紙」。每張畫由台灣合作藝術家小批量輸出,職人裱框、實木邊條、無酸卡紙、抗反光面板。從你下單那天起,它才開始被做出來。</>}
        meta="5/13 開賣 · 5/30 出貨 · 限量 100 件"
      />

      {/* manifesto split */}
      <section className="container-x pb-[clamp(80px,12vh,160px)]">
        <div className="grid grid-cols-12 gap-y-10 lg:gap-x-10 items-start">
          <div className="col-span-12 lg:col-span-4">
            <p className="eyebrow-zh opacity-60">主張</p>
            <h2 className="fluid-display-md mt-4 leading-[1.1] max-w-[12ch]">
              不囤現貨。
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-8 text-[17px] leading-[1.9] text-ink-soft">
            <p>
              囤的代價是——每年印錯尺寸、印錯顏色、滯銷打折、丟到清倉。100 件預售制就是把「猜需求」這件事拿掉:**下單那天**,你的畫才開始被做出來。
            </p>
            <p className="mt-6">
              每件背面手寫編號 #001–#100、日期戳印。你拿到的不只是一張畫,是裱框完成的成品、品牌海報筒、編號保證卡、防潮包材、掛牆五金一次到位。
            </p>
            <p className="mt-6 text-ink font-semibold">
              不打太極、不寫小字。你願意等,我們就把它做對。
            </p>
          </div>
        </div>
      </section>

      {/* 6 工序 */}
      <section className="context-bone">
        <div className="container-x py-[clamp(80px,12vh,160px)]">
          <p className="eyebrow-zh opacity-60">六道工序</p>
          <h2 className="fluid-display-lg mt-4 max-w-[18ch] leading-[1.05]">
            一張畫,怎麼從藝術家手上,走到你家牆上。
          </h2>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
            {STEPS.map((s) => (
              <div key={s.no} className="flex gap-6 border-t border-line pt-8">
                <div className="font-display font-bold text-[44px] leading-none tracking-tighter2 text-ink/85">
                  {s.no}
                </div>
                <div>
                  <h3 className="fluid-display-sm leading-[1.2]">{s.t}</h3>
                  <p className="mt-3 text-[15px] leading-[1.8] text-ink-soft max-w-[40ch]">
                    {s.d}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 17 天時間軸 */}
      <section className="container-x py-[clamp(80px,12vh,160px)]">
        <p className="eyebrow-zh opacity-60">17 天時間軸</p>
        <h2 className="fluid-display-lg mt-4 max-w-[18ch] leading-[1.05]">
          17 天裡每一天我們在做什麼。
        </h2>

        <ol className="mt-16 relative border-l border-line ml-3">
          {TIMELINE.map((row, i) => (
            <li key={i} className="pl-10 pb-12 last:pb-0 relative">
              <span className="absolute -left-[7px] top-1 w-3 h-3 rounded-full bg-ink ring-4 ring-white" />
              <div className="text-[12px] tracking-widish font-semibold opacity-70 uppercase">
                {row.day}
              </div>
              <h3 className="fluid-display-sm mt-2 leading-tight">{row.label}</h3>
              <p className="mt-2 text-[15px] leading-[1.7] text-ink-soft max-w-[52ch]">
                {row.desc}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* 3 出貨承諾 — 深色 */}
      <section className="context-dark">
        <div className="container-x py-[clamp(80px,12vh,160px)]">
          <p className="eyebrow opacity-70">出貨承諾</p>
          <h2 className="fluid-display-lg mt-4 max-w-[20ch] leading-[1.05]">
            如果我們做不到,你不應該承擔。
          </h2>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-10">
            {PROMISES.map((p) => (
              <div
                key={p.t}
                className="border-t border-white/20 pt-8"
              >
                <div className="font-display font-bold text-[clamp(56px,8vw,112px)] leading-[0.9] tracking-tighter2">
                  {p.big}
                </div>
                <h3 className="fluid-display-sm mt-6 leading-tight">{p.t}</h3>
                <p className="mt-3 text-[15px] leading-[1.8] text-white/70">
                  {p.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-x py-[clamp(80px,12vh,160px)]">
        <div className="grid grid-cols-12 gap-y-12 lg:gap-x-10">
          <div className="col-span-12 lg:col-span-4">
            <p className="eyebrow-zh opacity-60">FAQ</p>
            <h2 className="fluid-display-md mt-4 leading-[1.1] max-w-[14ch]">
              其他問題,我們先講清楚。
            </h2>
            <p className="mt-6 text-[14px] leading-[1.75] text-ink-soft max-w-[40ch]">
              這頁的答案不會用「我們致力於」「為您打造」這種句子。下面是我們真實的回答。
            </p>
          </div>
          <div className="col-span-12 lg:col-span-8">
            <div className="border-t border-line">
              {FAQ.map((f) => (
                <details
                  key={f.q}
                  className="group border-b border-line py-6"
                >
                  <summary className="flex items-start justify-between gap-6 cursor-pointer list-none">
                    <span className="text-[17px] md:text-[18px] font-semibold leading-snug">
                      {f.q}
                    </span>
                    <span className="mt-1 w-7 h-7 grid place-items-center border border-ink transition-transform group-open:rotate-45 shrink-0">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
                        <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                      </svg>
                    </span>
                  </summary>
                  <p className="mt-4 text-[15px] leading-[1.85] text-ink-soft max-w-[60ch]">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="border-t border-line">
        <div className="container-x py-[clamp(56px,9vh,120px)] flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <p className="eyebrow-zh opacity-60">準備好了嗎</p>
            <h2 className="fluid-display-md mt-4 leading-[1.1] max-w-[16ch]">
              鎖你的編號 · 5/13 12:00 開賣
            </h2>
            <p className="mt-4 text-[14px] tracking-widish opacity-60">
              前 50 名 9 折 + 海報筒 · 售完不補
            </p>
          </div>
          <a href="/founders-50" className="btn-pill self-start md:self-end">
            進 Founders 50 看套組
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
