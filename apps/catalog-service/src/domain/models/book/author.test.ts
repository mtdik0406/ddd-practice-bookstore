import { describe, expect, it } from "vitest";
import { DomainError } from "../../shared/domain-error.js";
import { Author } from "./author.js";

describe("Author", () => {
  describe("受け付ける著者名", () => {
    it.each([
      ["1文字の", "林"],
      ["ちょうど100文字の", "あ".repeat(100)],
      ["2文字分の領域を使う漢字（𠮷）で100文字の", "𠮷".repeat(100)],
      ["姓と名の間に空白を含む", "山田 太郎"],
      ["ピリオドと空白を含む", "J. R. R. Tolkien"],
    ])("%s著者名を受け付ける", (_, value) => {
      expect(new Author(value).value).toBe(value);
    });
  });

  describe("受け付けない著者名", () => {
    it.each([
      ["空の", ""],
      ["半角スペースだけの", "   "],
      ["全角スペースだけの", "　"],
      ["100文字より長い", "あ".repeat(101)],
      ["先頭に空白がある", " 山田太郎"],
      ["末尾に空白がある", "山田太郎　"],
    ])("%s著者名は受け付けない", (_, value) => {
      expect(() => new Author(value)).toThrow(DomainError);
    });
  });

  describe("同じ著者かどうか", () => {
    it("名前が同じなら同じ著者", () => {
      expect(new Author("山田太郎").equals(new Author("山田太郎"))).toBe(true);
    });

    it("名前が違えば別の著者", () => {
      expect(new Author("山田太郎").equals(new Author("鈴木花子"))).toBe(false);
    });
  });
});
