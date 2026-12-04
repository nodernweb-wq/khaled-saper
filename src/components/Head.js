const PILL = { blue: "bg-tint text-navy", orange: "bg-soft text-orange" };

export default function Head({ eyebrow, tone = "blue", title, id, center = false, hideTitle = false }) {
  return (
    <div className={center ? "text-center" : ""}>
      <span className={`inline-block rounded-full px-3.5 py-1.5 text-[11.5px] font-bold sm:px-4 sm:text-[13px] ${PILL[tone]}`}>{eyebrow}</span>
      <h2 id={id} className={hideTitle ? "sr-only" : "mt-3.5 text-[25px] font-extrabold leading-tight text-navy sm:text-4xl"}>{title}</h2>
    </div>
  );
}
