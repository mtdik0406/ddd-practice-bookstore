import { describe, expect, it } from "vitest";
import { DomainError } from "../../shared/domain-error.js";
import { Comment } from "./comment.js";

describe("Comment", () => {
  describe("受け付けるコメント", () => {
    it.each([
      ["1文字の", "良"],
      ["ちょうど1000文字の", "あ".repeat(1000)],
      ["絵文字（👨‍👩‍👧）で1000文字の", "👨‍👩‍👧".repeat(1000)],
      ["途中に改行を含む", "読みやすい。\n\n初心者におすすめ。"],
    ])("%sコメントを受け付ける", (_, value) => {
      expect(new Comment(value).value).toBe(value);
    });
  });

  describe("受け付けないコメント", () => {
    it.each([
      ["空の", ""],
      ["改行だけの", "\n\n"],
      ["1000文字より長い", "あ".repeat(1001)],
      ["先頭に空白がある", " 読みやすい。"],
      ["末尾に改行がある", "読みやすい。\n"],
    ])("%sコメントは受け付けない", (_, value) => {
      expect(() => new Comment(value)).toThrow(DomainError);
    });
  });

  describe("同じコメントかどうか", () => {
    it("本文が同じなら同じコメント", () => {
      expect(new Comment("読みやすい。").equals(new Comment("読みやすい。"))).toBe(true);
    });

    it("本文が違えば別のコメント", () => {
      expect(new Comment("読みやすい。").equals(new Comment("難しい。"))).toBe(false);
    });
  });
});
