import { describe, expect, it } from "vitest";
import { DomainError } from "../../shared/domain-error.js";
import { Author } from "./author.js";
import { Book } from "./book.js";
import { Isbn } from "./isbn.js";
import { Price } from "./price.js";
import { Title } from "./title.js";

const ISBN = "9784798126708";
const OTHER_ISBN = "9784873117782";

function createBook(
  overrides: { isbn?: string; title?: string; authors?: string[]; price?: number } = {},
): Book {
  return new Book({
    isbn: new Isbn(overrides.isbn ?? ISBN),
    title: new Title(overrides.title ?? "ドメイン駆動設計入門"),
    authors: (overrides.authors ?? ["山田太郎"]).map((name) => new Author(name)),
    price: new Price(overrides.price ?? 3000),
  });
}

describe("Book", () => {
  describe("著者", () => {
    it("著者が1人の書籍を作れる", () => {
      expect(createBook({ authors: ["山田太郎"] }).authors.map((a) => a.value)).toEqual([
        "山田太郎",
      ]);
    });

    it("共著の書籍は、著者を渡された順に持つ", () => {
      expect(createBook({ authors: ["鈴木花子", "山田太郎"] }).authors.map((a) => a.value)).toEqual(
        ["鈴木花子", "山田太郎"],
      );
    });

    it("著者がいない書籍は作れない", () => {
      expect(() => createBook({ authors: [] })).toThrow(DomainError);
    });

    it("同じ著者が2回並ぶ書籍は作れない", () => {
      expect(() => createBook({ authors: ["山田太郎", "鈴木花子", "山田太郎"] })).toThrow(
        DomainError,
      );
    });
  });

  describe("値段の変更", () => {
    it("値段を変えると、新しい値段になる", () => {
      const book = createBook({ price: 3000 });
      book.changePrice(new Price(3500));
      expect(book.price.value).toBe(3500);
    });
  });

  describe("同じ書籍かどうか", () => {
    it("ISBN が同じなら、書名・著者・値段が違っても同じ書籍", () => {
      const book = createBook();
      const other = createBook({ title: "別の書名", authors: ["鈴木花子"], price: 1000 });
      expect(book.equals(other)).toBe(true);
    });

    it("ISBN が違えば、書名・著者・値段が同じでも別の書籍", () => {
      expect(createBook().equals(createBook({ isbn: OTHER_ISBN }))).toBe(false);
    });
  });
});
