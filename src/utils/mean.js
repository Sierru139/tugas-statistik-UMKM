/**
 * Calculates the mean (average) of an array of numbers.
 * @param {number[]} data 
 * @returns {number}
 */
export const calculateMean = (data) => {
  if (!data || data.length === 0) return 0;
  const sum = data.reduce((acc, val) => acc + val, 0);
  return sum / data.length;
};
