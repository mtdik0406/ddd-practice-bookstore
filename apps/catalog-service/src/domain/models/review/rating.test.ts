import { describe, expect, it } from "vitest";
import { DomainError } from "../../shared/domain-error.js";
import { Rating } from "./rating.js";

describe("Rating", () => {
  describe("生成", () => {
    it.each([1, 3, 5])("%i は有効な評価として生成できる", (value) => {
      expect(new Rating(value).value).toBe(value);
    });

    it.each([0, 6, Number.NEGATIVE_INFINITY, Number.POSITIVE_INFINITY])(
      "範囲外の %d では生成できない",
      (value) => {
        expect(() => new Rating(value)).toThrow(DomainError);
      },
    );

    it("小数では生成できない", () => {
      expect(() => new Rating(3.5)).toThrow(DomainError);
    });

    it("NaN では生成できない", () => {
      expect(() => new Rating(Number.NaN)).toThrow(DomainError);
    });
  });

  describe("等価性", () => {
    it("同じ値の評価は等しい", () => {
      expect(new Rating(3).equals(new Rating(3))).toBe(true);
    });

    it("異なる値の評価は等しくない", () => {
      expect(new Rating(3).equals(new Rating(4))).toBe(false);
    });
  });
});
