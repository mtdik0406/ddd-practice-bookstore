/**
 * ドメイン全体で、何を空白とみなすかをそろえるための関数。
 * 空白は String.prototype.trim が除くもの（全角スペースと改行を含む）。
 */

export function isBlank(value: string): boolean {
  return value.trim() === "";
}

export function hasSurroundingWhitespace(value: string): boolean {
  return value !== value.trim();
}
