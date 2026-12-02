import { describe, expect, it } from "vitest";
import { DomainError } from "../../shared/domain-error.js";
import { Rating } from "./rating.js";

describe("Rating", () => {
  describe("受け付ける評価", () => {
    it.each([
      ["最低", 1],
      ["最高", 5],
    ])("%sの評価 %i を受け付ける", (_, value) => {
      expect(new Rating(value).value).toBe(value);
    });
  });

  describe("受け付けない評価", () => {
    it.each([
      ["1 より小さい", 0],
      ["5 より大きい", 6],
      ["整数でない", 3.5],
      ["数値でない", Number.NaN],
    ])("%s評価（%d）は受け付けない", (_, value) => {
      expect(() => new Rating(value)).toThrow(DomainError);
    });
  });

  describe("同じ評価かどうか", () => {
    it("値が同じなら同じ評価", () => {
      expect(new Rating(3).equals(new Rating(3))).toBe(true);
    });

    it("値が違えば別の評価", () => {
      expect(new Rating(3).equals(new Rating(4))).toBe(false);
    });
  });
});
