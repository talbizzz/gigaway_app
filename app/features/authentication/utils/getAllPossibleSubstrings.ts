/**
 * Get all contiguous substrings of a string.
 *
 * @param name - Input string (e.g., a person's name).
 * @param options.unique - If true, duplicate substrings are removed. Default: false.
 * @param options.includeEmpty - If true, includes the empty string "" as a substring. Default: false.
 * @returns An array of substrings.
 *
 * Time:  O(n^2)
 * Space: O(n^2) in worst case (number of substrings is n*(n+1)/2)
 */
export function getAllPossibleSubstrings(
  name: string,
  options: { unique?: boolean; includeEmpty?: boolean } = {}
): string[] {
  const { unique = false, includeEmpty = false } = options;

  const n = name?.length;
  if (n === 0) return includeEmpty ? [""] : [];

  if (unique) {
    const set = new Set<string>();
    if (includeEmpty) set.add("");
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j <= n; j++) {
        set.add(name.slice(i, j));
      }
    }
    return Array.from(set);
  } else {
    const out: string[] = [];
    if (includeEmpty) out.push("");
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j <= n; j++) {
        out.push(name.slice(i, j));
      }
    }
    return out;
  }
}
