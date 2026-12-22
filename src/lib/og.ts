// The link picture is drawn by next/og (Satori), which sets every line left to right. A Hebrew line has to be handed
// over already in the order the eye sees it: the words go from right to left, a Hebrew word's letters reversed, and a
// run of Latin words ("Full-stack developer") kept together in its own order.
const HEBREW = /[֐-׿]/u;

export function visualOrder(text: string, rtl: boolean): string {
  if (!rtl) return text;
  const runs: string[][] = [];
  for (const word of text.split(/\s+/u).filter(Boolean)) {
    const last = runs.at(-1);
    if (!HEBREW.test(word) && last && !HEBREW.test(last[0]!)) last.push(word);
    else runs.push([word]);
  }
  return runs
    .map((run) => (HEBREW.test(run[0]!) ? [...run[0]!].reverse().join("") : run.join(" ")))
    .reverse()
    .join(" ");
}
