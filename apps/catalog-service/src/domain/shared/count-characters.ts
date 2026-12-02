const graphemeSegmenter = new Intl.Segmenter("ja", { granularity: "grapheme" });

/**
 * 文字数を、人が見て数える文字数で数える（「𠮷」や「👨‍👩‍👧」も1文字）。
 * ドメイン全体で文字数の数え方をそろえるために、文字数の上限があるルールはこの関数を使う。
 */
export function countCharacters(value: string): number {
  return [...graphemeSegmenter.segment(value)].length;
}
