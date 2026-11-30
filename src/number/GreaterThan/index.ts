type Digit = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9';
type SmallerDigits = {
  '0': never;
  '1': '0';
  '2': '0' | '1';
  '3': '0' | '1' | '2';
  '4': '0' | '1' | '2' | '3';
  '5': '0' | '1' | '2' | '3' | '4';
  '6': '0' | '1' | '2' | '3' | '4' | '5';
  '7': '0' | '1' | '2' | '3' | '4' | '5' | '6';
  '8': '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7';
  '9': Exclude<Digit, '9'>;
};

type CompareLength<A extends string, B extends string> = A extends `${Digit}${infer ARest}`
  ? B extends `${Digit}${infer BRest}`
    ? CompareLength<ARest, BRest>
    : 'greater'
  : B extends ''
    ? 'equal'
    : 'less';

type GreaterDigits<
  A extends string,
  B extends string,
> = A extends `${infer AD extends Digit}${infer ARest}`
  ? B extends `${infer BD extends Digit}${infer BRest}`
    ? AD extends BD
      ? GreaterDigits<ARest, BRest>
      : BD extends SmallerDigits[AD]
        ? true
        : false
    : AD extends '0'
      ? GreaterDigits<ARest, ''>
      : true
  : false;

type AbsoluteParts<S extends string> = S extends `${infer I}.${infer F}` ? [I, F] : [S, ''];

type GreaterDecimal<
  A extends string,
  B extends string,
  AP extends [string, string] = AbsoluteParts<A>,
  BP extends [string, string] = AbsoluteParts<B>,
> =
  CompareLength<AP[0], BP[0]> extends 'greater'
    ? true
    : CompareLength<AP[0], BP[0]> extends 'less'
      ? false
      : AP[0] extends BP[0]
        ? GreaterDigits<AP[1], BP[1]>
        : GreaterDigits<AP[0], BP[0]>;

type CompareExponent<A extends string, B extends string> = A extends `-${infer AbsA}`
  ? B extends `-${infer AbsB}`
    ? GreaterDecimal<AbsB, AbsA>
    : false
  : B extends `-${string}`
    ? true
    : A extends `+${infer PosA}`
      ? B extends `+${infer PosB}`
        ? GreaterDecimal<PosA, PosB>
        : false
      : false;

type GreaterMagnitude<A extends string, B extends string> = A extends `${infer AM}e${infer AE}`
  ? B extends `${infer BM}e${infer BE}`
    ? AE extends BE
      ? GreaterDecimal<AM, BM>
      : CompareExponent<AE, BE>
    : B extends '0'
      ? true
      : AE extends `+${string}`
        ? true
        : false
  : B extends `${string}e${infer BE}`
    ? A extends '0'
      ? false
      : BE extends `-${string}`
        ? true
        : false
    : GreaterDecimal<A, B>;

type Compare<A extends string, B extends string> = A extends B
  ? false
  : A extends `-${infer AbsA}`
    ? B extends `-${infer AbsB}`
      ? GreaterMagnitude<AbsB, AbsA>
      : false
    : B extends `-${string}`
      ? true
      : GreaterMagnitude<A, B>;

/**
 *
 * Type that checks if the first number is greater than the second number
 *
 * 두 숫자를 비교하여 첫 번째 숫자가 두 번째 숫자보다 큰지 확인하는 타입
 *
 * @param T 비교할 첫 번째 숫자 / First number to compare
 *
 * @param U 비교할 두 번째 숫자 / Second number to compare
 *
 * @returns T > U 여부를 나타내는 boolean / boolean representing whether T > U
 *
 * @example
 *
 * type cases = [
 *   Expect<Equal<GreaterThan<1, 0>, true>>,
 *   Expect<Equal<GreaterThan<5, 3>, true>>,
 *   Expect<Equal<GreaterThan<-1, -2>, true>>,
 *   Expect<Equal<GreaterThan<3, 5>, false>>,
 *   Expect<Equal<GreaterThan<0, 1>, false>>,
 * ]
 *
 * @link https://www.utilscript.site/docs/usage-number/greater-than
 *
 */
export type GreaterThan<T extends number, U extends number> = T extends unknown
  ? U extends unknown
    ? number extends T | U
      ? boolean
      : Compare<`${T}`, `${U}`>
    : never
  : never;
