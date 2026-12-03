import { countCharacters } from "../../shared/count-characters.js";
import { DomainError } from "../../shared/domain-error.js";
import { hasSurroundingWhitespace, isBlank } from "../../shared/whitespace.js";

/**
 * 投稿者名の最大文字数。規格ではなく、この書店が決めたルール。
 */
const MAX_LENGTH = 50;

/**
 * レビューの投稿者名
 */
export class ReviewerName {
  readonly #value: string;

  constructor(value: string) {
    if (isBlank(value)) {
      throw new DomainError("投稿者名は空白以外の文字を含まなければなりません");
    }
    if (hasSurroundingWhitespace(value)) {
      throw new DomainError(`投稿者名の前後に空白があってはなりません（受け取った値: "${value}"）`);
    }
    if (countCharacters(value) > MAX_LENGTH) {
      throw new DomainError(`投稿者名は${MAX_LENGTH}文字以下でなければなりません`);
    }
    this.#value = value;
  }

  get value(): string {
    return this.#value;
  }

  equals(other: ReviewerName): boolean {
    return this.#value === other.#value;
  }
}
