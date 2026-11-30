import { Tuple } from '../../primitive/Tuple';
import { MatchReadonly } from '../MatchReadonly';

type Remove<
  T extends Tuple,
  Count extends number,
  Removed extends Tuple = [],
> = Removed['length'] extends Count
  ? T
  : T extends readonly [unknown, ...infer Rest]
    ? Remove<Rest, Count, [...Removed, unknown]>
    : [];

type SpliceAt<
  T extends Tuple,
  Start extends number,
  Delete extends number,
  Insert extends Tuple,
  Before extends Tuple = [],
> = Before['length'] extends Start
  ? [...Before, ...Insert, ...Remove<T, Delete>]
  : T extends readonly [infer First, ...infer Rest]
    ? SpliceAt<Rest, Start, Delete, Insert, [...Before, First]>
    : Before;

/**
 *
 * Type that removes elements from an array and optionally adds new elements
 *
 * 배열에서 요소를 제거하고 선택적으로 새 요소를 추가하는 타입
 *
 * @param T The array type to work with / 작업할 배열 타입
 *
 * @param Start The starting index to remove elements (default: 0) / 요소를 제거할 시작 인덱스 (기본값: 0)
 *
 * @param Delete The number of elements to remove (default: array length) / 제거할 요소의 수 (기본값: 배열의 길이)
 *
 * @param Insert Array of new elements to insert (default: empty array) / 삽입할 새 요소들의 배열 (기본값: 빈 배열)
 *
 * @example
 *
 * type cases = [
 *   Expect<Equal<Splice<[1, 2, 3], 1, 1>, [1, 3]>>,
 *   Expect<Equal<Splice<[1, 2, 3], 1, 2>, [1]>>,
 *   Expect<Equal<Splice<[1, 2, 3], 1, 0, [9, 10]>, [1, 9, 10, 2, 3]>>,
 * ]
 *
 * @link https://www.utilscript.site/docs/usage-array/splice
 *
 */

type NonNegativeInteger<N extends number> = `${N}` extends `${bigint}`
  ? `${N}` extends `-${string}`
    ? never
    : N
  : never;

type SpliceOne<
  T extends Tuple,
  Start extends number,
  Delete extends number,
  Insert extends Tuple,
> = number extends Start
  ? MatchReadonly<T, Array<T[number] | Insert[number]>>
  : [NonNegativeInteger<Start>] extends [never]
    ? T
    : number extends T['length'] | Delete
      ? MatchReadonly<T, Array<T[number] | Insert[number]>>
      : T extends Required<T>
        ? MatchReadonly<
            T,
            SpliceAt<T, Start, [NonNegativeInteger<Delete>] extends [never] ? 0 : Delete, Insert>
          >
        : MatchReadonly<T, Array<T[number] | Insert[number]>>;

export type Splice<
  T extends Tuple,
  Start extends number = 0,
  Delete extends number = T['length'],
  Insert extends Tuple = [],
> = T extends unknown
  ? Start extends unknown
    ? Delete extends unknown
      ? SpliceOne<T, Start, Delete, Insert>
      : never
    : never
  : never;
