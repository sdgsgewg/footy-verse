/**
 * Mengambil nilai dari nested object berdasarkan dot-separated path.
 *
 * Contoh:
 * getNestedValue(values, "careers[0].shirt_numbers")
 */
export function getNestedValue<T = unknown>(
  obj: unknown,
  path: string,
): T | undefined {
  const normalizedPath = path.replace(/\[(\d+)\]/g, ".$1");

  return normalizedPath.split(".").reduce<unknown>((current, key) => {
    if (
      current === null ||
      current === undefined ||
      typeof current !== "object"
    ) {
      return undefined;
    }

    return (current as Record<string, unknown>)[key];
  }, obj) as T | undefined;
}
