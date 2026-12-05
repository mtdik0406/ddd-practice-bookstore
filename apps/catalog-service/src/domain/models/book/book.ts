import { DomainError } from "../../shared/domain-error.js";
import type { Author } from "./author.js";
import type { Isbn } from "./isbn.js";
import type { Price } from "./price.js";
import type { Title } from "./title.js";

function hasDuplicate(authors: readonly Author[]): boolean {
  return authors.some(
    (author, index) => authors.findIndex((other) => other.equals(author)) !== index,
  );
}

/**
 * 書店が扱う書籍。単行本・文庫・電子書籍は、別の ISBN を持つ別の書籍として扱う。
 *
 * 著者は渡された順に持ち、先頭を筆頭の著者とする。
 * 同じ著者が2回並ぶのは入力の誤りとみなし、受け付けない。
 */
export class Book {
  readonly #isbn: Isbn;
  readonly #title: Title;
  readonly #authors: readonly Author[];
  #price: Price;

  constructor(params: { isbn: Isbn; title: Title; authors: readonly Author[]; price: Price }) {
    if (params.authors.length === 0) {
      throw new DomainError("書籍には著者が1人以上必要です");
    }
    if (hasDuplicate(params.authors)) {
      throw new DomainError("書籍の著者に同じ著者が重複してはなりません");
    }
    this.#isbn = params.isbn;
    this.#title = params.title;
    this.#authors = [...params.authors];
    this.#price = params.price;
  }

  get isbn(): Isbn {
    return this.#isbn;
  }

  get title(): Title {
    return this.#title;
  }

  get authors(): readonly Author[] {
    return this.#authors;
  }

  get price(): Price {
    return this.#price;
  }

  changePrice(price: Price): void {
    this.#price = price;
  }

  equals(other: Book): boolean {
    return this.#isbn.equals(other.#isbn);
  }
}
