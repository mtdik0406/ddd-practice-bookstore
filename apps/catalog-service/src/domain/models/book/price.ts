import { DomainError } from "../../shared/domain-error.js";

const MIN_PRICE = 1;

/**
 * 価格の上限（円）。規格ではなく、この書店が決めたルール。
 */
const MAX_PRICE = 1_000_000;

/**
 * 書籍の価格（税抜の本体価格、日本円）
 *
 * 1円単位の整数で持つ。税込の金額は、税率を当てて別に計算する。
 */
export class Price {
  readonly #value: number;

  constructor(value: number) {
    if (!Number.isInteger(value) || value < MIN_PRICE || value > MAX_PRICE) {
      throw new DomainError(
        `価格は${MIN_PRICE}円から${MAX_PRICE}円までの整数でなければなりません（受け取った値: ${value}）`,
      );
    }
    this.#value = value;
  }

  get value(): number {
    return this.#value;
  }

  equals(other: Price): boolean {
    return this.#value === other.#value;
  }
}
