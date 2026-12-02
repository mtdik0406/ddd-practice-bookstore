/**
 * ドメインのルールに反したことを表すエラー
 *
 * プログラムの不具合（組み込みの Error・TypeError・RangeError など）と区別するために使う。
 */
export class DomainError extends Error {
  override readonly name: string = "DomainError";
}
