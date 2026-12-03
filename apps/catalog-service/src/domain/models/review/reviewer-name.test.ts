import { describe, expect, it } from "vitest";
import { DomainError } from "../../shared/domain-error.js";
import { ReviewerName } from "./reviewer-name.js";

describe("ReviewerName", () => {
  describe("受け付ける投稿者名", () => {
    it.each([
      ["1文字の", "林"],
      ["ちょうど50文字の", "あ".repeat(50)],
      ["2文字分の領域を使う漢字（𠮷）で50文字の", "𠮷".repeat(50)],
      ["間に空白を含む", "本好き 太郎"],
    ])("%s投稿者名を受け付ける", (_, value) => {
      expect(new ReviewerName(value).value).toBe(value);
    });
  });

  describe("受け付けない投稿者名", () => {
    it.each([
      ["空の", ""],
      ["半角スペースだけの", "   "],
      ["全角スペースだけの", "　"],
      ["50文字より長い", "あ".repeat(51)],
      ["先頭に空白がある", " 本好き太郎"],
      ["末尾に空白がある", "本好き太郎　"],
    ])("%s投稿者名は受け付けない", (_, value) => {
      expect(() => new ReviewerName(value)).toThrow(DomainError);
    });
  });

  describe("同じ投稿者名かどうか", () => {
    it("名前が同じなら同じ投稿者名", () => {
      expect(new ReviewerName("本好き太郎").equals(new ReviewerName("本好き太郎"))).toBe(true);
    });

    it("名前が違えば別の投稿者名", () => {
      expect(new ReviewerName("本好き太郎").equals(new ReviewerName("読書家花子"))).toBe(false);
    });
  });
});
