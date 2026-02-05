// Frontend-only: no Firebase. Mock data.

export const getTopUsersByPoints = async (topN = 100) => {
  return [];
};

/** Get current user's rank (mock: returns null when no backend). */
export const getUserRank = async (address) => {
  if (!address) return null;
  return null;
};
