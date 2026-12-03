import { describe, expect, it } from "vitest";
import { hasSurroundingWhitespace, isBlank } from "./whitespace.js";

describe("isBlank", () => {
  describe("空白だけとみなす", () => {
    it.each([
      ["空文字", ""],
      ["半角スペースだけ", "   "],
      ["全角スペースだけ", "　"],
      ["改行とタブだけ", "\n\t"],
    ])("%sは空白だけ", (_, value) => {
      expect(isBlank(value)).toBe(true);
    });
  });

  describe("空白だけとみなさない", () => {
    it.each([
      ["空白を含まない", "本"],
      ["間に空白がある", "山田 太郎"],
      ["前後に空白がある", " 本 "],
    ])("%s文字列は空白だけではない", (_, value) => {
      expect(isBlank(value)).toBe(false);
    });
  });
});

describe("hasSurroundingWhitespace", () => {
  describe("前後に空白があるとみなす", () => {
    it.each([
      ["先頭に半角スペース", " 本"],
      ["末尾に全角スペース", "本　"],
      ["末尾に改行", "本\n"],
      ["空白だけ", "   "],
    ])("%sがある", (_, value) => {
      expect(hasSurroundingWhitespace(value)).toBe(true);
    });
  });

  describe("前後に空白がないとみなす", () => {
    it.each([
      ["空白を含まない", "本"],
      ["間にだけ空白がある", "山田 太郎"],
      ["空文字", ""],
    ])("%s文字列には前後の空白がない", (_, value) => {
      expect(hasSurroundingWhitespace(value)).toBe(false);
    });
  });
});
