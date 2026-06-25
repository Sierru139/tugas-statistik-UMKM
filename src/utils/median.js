/**
 * Calculates the median of an array of numbers.
 * @param {number[]} data 
 * @returns {number}
 */
export const calculateMedian = (data) => {
  if (!data || data.length === 0) return 0;
  
  // Sort array in ascending order
  const sorted = [...data].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);

  if (sorted.length % 2 === 0) {
    return (sorted[mid - 1] + sorted[mid]) / 2;
  } else {
    return sorted[mid];
  }
};
