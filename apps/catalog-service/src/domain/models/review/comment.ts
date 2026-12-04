import { countCharacters } from "../../shared/count-characters.js";
import { DomainError } from "../../shared/domain-error.js";
import { hasSurroundingWhitespace, isBlank } from "../../shared/whitespace.js";

/**
 * コメントの最大文字数。規格ではなく、この書店が決めたルール。
 */
const MAX_LENGTH = 1000;

/**
 * レビューのコメント（本文）
 *
 * 途中の改行は受け付ける。不適切な表現かどうかは、ここでは判定しない。
 * 判定の基準は変わりやすく、基準を変えたときに保存済みのコメントまで作れなくなるのを避けるため。
 */
export class Comment {
  readonly #value: string;

  constructor(value: string) {
    if (isBlank(value)) {
      throw new DomainError("コメントは空白以外の文字を含まなければなりません");
    }
    if (hasSurroundingWhitespace(value)) {
      throw new DomainError("コメントの前後に空白や改行があってはなりません");
    }
    if (countCharacters(value) > MAX_LENGTH) {
      throw new DomainError(`コメントは${MAX_LENGTH}文字以下でなければなりません`);
    }
    this.#value = value;
  }

  get value(): string {
    return this.#value;
  }

  equals(other: Comment): boolean {
    return this.#value === other.#value;
  }
}
