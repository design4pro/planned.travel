/**
 * Whether a point is in Japan, for the one rule that asks: no routed answer is requested or claimed
 * there (ADR 0019, HERE Platform Terms §6.4 a and §6.4 k).
 *
 * Rectangles, not a border, and drawn generously on purpose: calling a point near Japan Japanese
 * costs a straight line where a road line was possible, while the opposite mistake breaches a
 * contract. They stay clear of the Korean mainland, Vladivostok, Sakhalin and Taiwan.
 */

/** `[south, west, north, east]`, in degrees. */
const JAPAN_BOXES: ReadonlyArray<readonly [number, number, number, number]> = [
  // Honshu, Shikoku and most of Kyushu.
  [30, 129.4, 41.6, 146],
  // Hokkaido.
  [41.3, 139.2, 45.7, 146],
  // Tsushima.
  [34, 129.1, 34.75, 129.5],
  // The western edge of Kyushu: Goto, Hirado, Nagasaki.
  [31, 128.5, 33.5, 129.5],
  // Okinawa, Amami and Yonaguni.
  [24, 122.9, 31, 132],
  // Ogasawara, Daito and Minamitorishima.
  [20, 131, 31, 154.1],
]

export function isInJapan(point: {
  readonly lat: number
  readonly lng: number
}): boolean {
  return JAPAN_BOXES.some(
    ([south, west, north, east]) =>
      point.lat >= south &&
      point.lat <= north &&
      point.lng >= west &&
      point.lng <= east,
  )
}
