import { DomainError } from "../../shared/domain-error.js";

/**
 * レビューの評価（1〜5 の整数）
 */
export class Rating {
  static readonly MIN = 1;
  static readonly MAX = 5;

  readonly #value: number;

  constructor(value: number) {
    if (!Number.isInteger(value) || value < Rating.MIN || value > Rating.MAX) {
      throw new DomainError(
        `評価は${Rating.MIN}から${Rating.MAX}までの整数でなければなりません（受け取った値: ${value}）`,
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
