import { countCharacters } from "../../shared/count-characters.js";
import { DomainError } from "../../shared/domain-error.js";

/**
 * 著者名の最大文字数。規格ではなく、この書店が決めたルール。
 */
const MAX_LENGTH = 100;

/**
 * 書籍の著者（1人分の著者名）
 *
 * 翻訳者・編者・監修者は含まない。
 */
export class Author {
  readonly #value: string;

  constructor(value: string) {
    if (isBlank(value)) {
      throw new DomainError("著者名は空白以外の文字を含まなければなりません");
    }
    if (hasSurroundingWhitespace(value)) {
      throw new DomainError(`著者名の前後に空白があってはなりません（受け取った値: "${value}"）`);
    }
    if (countCharacters(value) > MAX_LENGTH) {
      throw new DomainError(`著者名は${MAX_LENGTH}文字以下でなければなりません`);
    }
    this.#value = value;
  }

  get value(): string {
    return this.#value;
  }

  equals(other: Author): boolean {
    return this.#value === other.#value;
  }
}

function isBlank(value: string): boolean {
  return value.trim() === "";
}

function hasSurroundingWhitespace(value: string): boolean {
  return value !== value.trim();
}
