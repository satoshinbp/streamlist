export async function fetchAllData<T>(
  fetchPaginatedData: (page: number) => Promise<{
    results: T[];
    page: number;
    totalPages: number;
    totalResults: number;
  }>,
) {
  let page = 1;
  const results: T[] = [];
  while (true) {
    const res = await fetchPaginatedData(page);
    results.push(...res.results);

    if (page >= res.totalPages) break;
    page++;
  }

  return results;
}
