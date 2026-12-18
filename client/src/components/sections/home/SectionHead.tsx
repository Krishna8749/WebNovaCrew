/** Section heading row used by every panel: heading on 7 columns, intro on 5. */
export function SectionHead({ title, text, aside, center }: { title: React.ReactNode; text?: React.ReactNode; aside?: React.ReactNode; center?: boolean }) {
  // `center`: centred below lg, for sections whose content is centred on mobile.
  return (
    <div className={`grid gap-6 lg:grid-cols-12 lg:items-end ${center ? "text-center lg:text-left" : ""}`}>
      <h2 className="t-h2 lg:col-span-7">{title}</h2>
      {text && <p className="t-lead lg:col-span-5 lg:pl-10">{text}</p>}
      {aside && <div className={`lg:col-span-5 lg:flex lg:justify-end ${center ? "flex justify-center" : ""}`}>{aside}</div>}
    </div>
  );
}
