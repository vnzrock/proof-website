type Props = {
  eyebrow: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  variant?: "light" | "dark" | "bone";
  align?: "left" | "center";
  meta?: string;
};

export default function PageHero({
  eyebrow,
  title,
  sub,
  variant = "light",
  align = "left",
  meta,
}: Props) {
  const bg =
    variant === "dark"
      ? "context-dark"
      : variant === "bone"
        ? "context-bone"
        : "bg-white text-ink";
  const alignCls = align === "center" ? "text-center items-center" : "";

  return (
    <section className={`${bg} pt-[112px] md:pt-[140px] pb-[clamp(56px,9vh,120px)]`}>
      <div className={`container-x flex flex-col ${alignCls}`}>
        <p className="eyebrow opacity-70 fade-up">{eyebrow}</p>
        <h1 className="fluid-display-xl mt-6 fade-up delay-1 max-w-[22ch] leading-[0.96]">
          {title}
        </h1>
        {sub && (
          <p className="mt-8 text-[18px] md:text-[20px] leading-[1.7] max-w-[52ch] opacity-80 fade-up delay-2">
            {sub}
          </p>
        )}
        {meta && (
          <p className="mt-10 text-[12px] tracking-widish uppercase opacity-60 fade-up delay-3">
            {meta}
          </p>
        )}
      </div>
    </section>
  );
}
