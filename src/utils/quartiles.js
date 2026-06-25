import { calculateMedian } from './median';

/**
 * Calculates Q1, Q2, Q3, and IQR of an array of numbers.
 * @param {number[]} data 
 * @returns {Object} { q1, q2, q3, iqr }
 */
export const calculateQuartiles = (data) => {
  if (!data || data.length === 0) return { q1: 0, q2: 0, q3: 0, iqr: 0 };
  
  const sorted = [...data].sort((a, b) => a - b);
  const q2 = calculateMedian(sorted);
  
  const mid = Math.floor(sorted.length / 2);
  
  // Lower half for Q1
  const lowerHalf = sorted.slice(0, mid);
  const q1 = calculateMedian(lowerHalf);
  
  // Upper half for Q3
  // If odd length, skip the exact middle element for halves
  const upperHalf = sorted.length % 2 === 0 ? sorted.slice(mid) : sorted.slice(mid + 1);
  const q3 = calculateMedian(upperHalf);
  
  const iqr = q3 - q1;
  
  return { q1, q2, q3, iqr };
};
