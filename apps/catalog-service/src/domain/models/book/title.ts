import { countCharacters } from "../../shared/count-characters.js";
import { DomainError } from "../../shared/domain-error.js";

/**
 * タイトルの最大文字数。規格ではなく、この書店が決めたルール。
 */
const MAX_LENGTH = 1000;

/**
 * 書籍のタイトル（書名）
 */
export class Title {
  readonly #value: string;

  constructor(value: string) {
    if (isBlank(value)) {
      throw new DomainError("タイトルは空白以外の文字を含まなければなりません");
    }
    if (hasSurroundingWhitespace(value)) {
      throw new DomainError(`タイトルの前後に空白があってはなりません（受け取った値: "${value}"）`);
    }
    if (countCharacters(value) > MAX_LENGTH) {
      throw new DomainError(`タイトルは${MAX_LENGTH}文字以下でなければなりません`);
    }
    this.#value = value;
  }

  get value(): string {
    return this.#value;
  }

  equals(other: Title): boolean {
    return this.#value === other.#value;
  }
}

function isBlank(value: string): boolean {
  return value.trim() === "";
}

function hasSurroundingWhitespace(value: string): boolean {
  return value !== value.trim();
}
