// Standard wrapper for every collection response.
export const paginated = <T>(data: T[], total: number, page: number, limit: number) => ({
  data,
  page,
  limit,
  total,
});

export const toSkip = (page: number, limit: number) => (page - 1) * limit;
