import { DomainError } from "../../shared/domain-error.js";

const MIN_RATING = 1;
const MAX_RATING = 5;

/**
 * レビューの評価
 */
export class Rating {
  readonly #value: number;

  constructor(value: number) {
    if (!Number.isInteger(value) || value < MIN_RATING || value > MAX_RATING) {
      throw new DomainError(
        `評価は${MIN_RATING}から${MAX_RATING}までの整数でなければなりません（受け取った値: ${value}）`,
      );
    }
    this.#value = value;
  }

  get value(): number {
    return this.#value;
  }

  equals(other: Rating): boolean {
    return this.#value === other.#value;
  }
}
