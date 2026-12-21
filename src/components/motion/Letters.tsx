// A line that appears letter by letter on the first screen (decided by Dima on 22.12.2026). Screen readers get the
// whole text once; the letters are drawn in their own spans, each word kept whole so lines still break between words.
// Motion and its reduced variant: globals.css, .intro-letter.
type Props = { text: string; start?: number };

export function Letters({ text, start = 0 }: Props) {
  let index = start;
  return (
    <>
      <span className="sr-only">{text}</span>
      {text.split(" ").map((word, w) => (
        <span key={w} aria-hidden="true">
          {w > 0 && " "}
          <span className="inline-block whitespace-nowrap">
            {Array.from(word).map((letter, l) => (
              <span key={l} className="intro-letter" style={{ "--i": index++ } as React.CSSProperties}>
                {letter}
              </span>
            ))}
          </span>
        </span>
      ))}
    </>
  );
}

// How many letters a line has, so the next line can start where this one ends.
export function letterCount(text: string): number {
  return Array.from(text.replace(/ /g, "")).length;
}
