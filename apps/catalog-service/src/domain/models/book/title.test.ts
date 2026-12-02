import { describe, expect, it } from "vitest";
import { DomainError } from "../../shared/domain-error.js";
import { Title } from "./title.js";

describe("Title", () => {
  describe("受け付けるタイトル", () => {
    it.each([
      ["1文字の", "本"],
      ["ちょうど1000文字の", "あ".repeat(1000)],
      ["2文字分の領域を使う漢字（𠮷）で1000文字の", "𠮷".repeat(1000)],
      ["複数の記号を組み合わせた絵文字（👨‍👩‍👧）で1000文字の", "👨‍👩‍👧".repeat(1000)],
      ["途中に空白を含む", "ドメイン駆動設計 入門"],
    ])("%sタイトルを受け付ける", (_, value) => {
      expect(new Title(value).value).toBe(value);
    });
  });

  describe("受け付けないタイトル", () => {
    it.each([
      ["空の", ""],
      ["半角スペースだけの", "   "],
      ["全角スペースだけの", "　"],
      ["1000文字より長い", "あ".repeat(1001)],
      ["先頭に空白がある", " ドメイン駆動設計"],
      ["末尾に空白がある", "ドメイン駆動設計　"],
    ])("%sタイトルは受け付けない", (_, value) => {
      expect(() => new Title(value)).toThrow(DomainError);
    });
  });

  describe("同じタイトルかどうか", () => {
    it("文字が同じなら同じタイトル", () => {
      expect(new Title("ドメイン駆動設計").equals(new Title("ドメイン駆動設計"))).toBe(true);
    });

    it("文字が違えば別のタイトル", () => {
      expect(new Title("ドメイン駆動設計").equals(new Title("ドメイン駆動設計入門"))).toBe(false);
    });
  });
});
