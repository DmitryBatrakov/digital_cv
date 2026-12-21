// Two labels of one button in the same place: the hidden one still takes its room, so the button keeps the width of
// the longer label whichever is shown ("Learn more" / "Show less" in every language). The hidden one is invisible to
// screen readers too.
export function SwapLabel({ first, second, showSecond }: { first: string; second: string; showSecond: boolean }) {
  return (
    <span className="grid">
      <span className={`col-start-1 row-start-1 ${showSecond ? "invisible" : ""}`}>{first}</span>
      <span className={`col-start-1 row-start-1 ${showSecond ? "" : "invisible"}`}>{second}</span>
    </span>
  );
}
