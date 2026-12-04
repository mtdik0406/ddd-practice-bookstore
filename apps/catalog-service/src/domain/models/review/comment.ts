import { countCharacters } from "../../shared/count-characters.js";
import { DomainError } from "../../shared/domain-error.js";
import { isBlank } from "../../shared/whitespace.js";

/**
 * コメントの最大文字数。規格ではなく、この書店が決めたルール。
 */
const MAX_LENGTH = 1000;

/**
 * レビューのコメント（本文）
 *
 * 前後の空白や改行を弾かない。自由に書く文章では、字下げや末尾の改行も書き手の意図であり、
 * 本文が同じかどうかを比べる業務もないので、値をそろえる必要がないため。
 *
 * 不適切な表現かどうかを判定しない。判定の基準は変わりやすく、基準を変えたときに
 * 保存済みのコメントまで作れなくなるのを避けるため。
 */
export class Comment {
  readonly #value: string;

  constructor(value: string) {
    if (isBlank(value)) {
      throw new DomainError("コメントは空白以外の文字を含まなければなりません");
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
