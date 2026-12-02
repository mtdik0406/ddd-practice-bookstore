import { DomainError } from "../../shared/domain-error.js";

const ISBN_LENGTH = 13;
/**
 * 「書籍である」ことを表す先頭3桁（GS1 プリフィックス）。
 * 商品のバーコード番号を管理する GS1 が、書籍のために 978・979 を割り当てている。
 * 出典: 利用の手引き 2025年版 p.15, p.17
 */
const GS1_PREFIXES = ["978", "979"] as const;
/**
 * 979-0 は楽譜の番号（ISMN）が使う範囲で、ISBN には割り当てられていない。
 * 出典: https://www.ismn-international.org/ismn/the-ismn/ 、International ISBN Agency の Range Message（2026-12-02 版）
 */
const ISMN_PREFIX = "9790";

/**
 * ISBN（国際標準図書番号）
 *
 * 2007年1月から ISBN は13桁で運用されているため、13桁を唯一の形として扱う。
 * ISBN-10 とハイフン付きの表記は受け付けないので、13桁・ハイフンなしにそろえてから渡す。
 *
 * check digit は、日本図書コード管理センターの用語で「チェック数字」。
 * 出典: ISBN（国際標準図書番号）および日本図書コード・書籍 JAN コード 利用の手引き 2025年版 p.8, p.16, p.20
 * https://isbn.jpo.or.jp/doc/ISBN_jp2025.pdf
 */
export class Isbn {
  readonly #value: string;

  constructor(value: string) {
    if (!isThirteenDigits(value)) {
      throw new DomainError(
        `ISBN は${ISBN_LENGTH}桁の数字でなければなりません（受け取った値: ${value}）`,
      );
    }
    if (!startsWithBookPrefix(value)) {
      throw new DomainError(
        `ISBN は ${GS1_PREFIXES.join(" または ")} で始まらなければなりません（受け取った値: ${value}）`,
      );
    }
    if (isMusicNumber(value)) {
      throw new DomainError(
        `ISBN は ${ISMN_PREFIX} で始まってはなりません（楽譜の番号 ISMN の範囲。受け取った値: ${value}）`,
      );
    }
    if (!hasValidCheckDigit(value)) {
      throw new DomainError(`ISBN のチェック数字が正しくありません（受け取った値: ${value}）`);
    }
    this.#value = value;
  }

  get value(): string {
    return this.#value;
  }

  equals(other: Isbn): boolean {
    return this.#value === other.#value;
  }
}

function isThirteenDigits(value: string): boolean {
  return /^\d+$/.test(value) && value.length === ISBN_LENGTH;
}

function startsWithBookPrefix(value: string): boolean {
  return GS1_PREFIXES.some((prefix) => value.startsWith(prefix));
}

function isMusicNumber(value: string): boolean {
  return value.startsWith(ISMN_PREFIX);
}

function hasValidCheckDigit(value: string): boolean {
  const digitsWithoutCheckDigit = value.slice(0, -1);
  const checkDigit = value.slice(-1);
  return calculateCheckDigit(digitsWithoutCheckDigit) === checkDigit;
}

function calculateCheckDigit(digitsWithoutCheckDigit: string): string {
  const sum = [...digitsWithoutCheckDigit].reduce((partialSum, digit, index) => {
    const weight = index % 2 === 0 ? 1 : 3;
    return partialSum + Number(digit) * weight;
  }, 0);
  return String((10 - (sum % 10)) % 10);
}
