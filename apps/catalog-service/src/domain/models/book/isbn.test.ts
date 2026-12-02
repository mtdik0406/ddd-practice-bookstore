import { describe, expect, it } from "vitest";
import { DomainError } from "../../shared/domain-error.js";
import { Isbn } from "./isbn.js";

describe("Isbn", () => {
  describe("受け付ける ISBN", () => {
    it.each([
      ["978", "9784798126708"],
      ["979", "9791000000008"],
    ])("%s で始まる ISBN-13 を受け付ける", (_, value) => {
      expect(new Isbn(value).value).toBe(value);
    });
  });

  describe("受け付けない ISBN", () => {
    it.each([
      ["13桁より短い", "978479812670"],
      ["13桁より長い", "97847981267080"],
      ["旧規格の10桁（ISBN-10）の", "4167158051"],
      ["数字以外の文字（空白）を含む", "97847981267 8"],
      ["ハイフンを含む", "978-4-7981-2670-8"],
      ["978・979 以外で始まる", "9774798126709"],
      ["楽譜の番号（ISMN）の範囲 979-0 で始まる", "9790000000001"],
      ["チェック数字が合わない", "9784798126707"],
    ])("%sものは受け付けない", (_, value) => {
      expect(() => new Isbn(value)).toThrow(DomainError);
    });
  });

  describe("同じ ISBN かどうか", () => {
    it("番号が同じなら同じ ISBN", () => {
      expect(new Isbn("9784798126708").equals(new Isbn("9784798126708"))).toBe(true);
    });

    it("番号が違えば別の ISBN", () => {
      expect(new Isbn("9784798126708").equals(new Isbn("9784167158057"))).toBe(false);
    });
  });
});
