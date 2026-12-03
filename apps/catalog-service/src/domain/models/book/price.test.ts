import { describe, expect, it } from "vitest";
import { DomainError } from "../../shared/domain-error.js";
import { Price } from "./price.js";

describe("Price", () => {
  describe("受け付ける価格", () => {
    it.each([
      ["最低", 1],
      ["最高", 1_000_000],
    ])("%sの価格 %i 円を受け付ける", (_, value) => {
      expect(new Price(value).value).toBe(value);
    });
  });

  describe("受け付けない価格", () => {
    it.each([
      ["1円より小さい", 0],
      ["100万円より大きい", 1_000_001],
      ["1円単位でない", 1500.5],
      ["数値でない", Number.NaN],
    ])("%s価格（%d）は受け付けない", (_, value) => {
      expect(() => new Price(value)).toThrow(DomainError);
    });
  });

  describe("同じ価格かどうか", () => {
    it("金額が同じなら同じ価格", () => {
      expect(new Price(1500).equals(new Price(1500))).toBe(true);
    });

    it("金額が違えば別の価格", () => {
      expect(new Price(1500).equals(new Price(1600))).toBe(false);
    });
  });
});
