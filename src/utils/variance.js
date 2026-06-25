import { calculateMean } from './mean';

/**
 * Calculates the population variance of an array of numbers.
 * @param {number[]} data 
 * @returns {number}
 */
export const calculateVariance = (data) => {
  if (!data || data.length === 0) return 0;
  
  const mean = calculateMean(data);
  const squaredDifferences = data.map(val => Math.pow(val - mean, 2));
  
  const sumSquaredDiff = squaredDifferences.reduce((acc, val) => acc + val, 0);
  
  return sumSquaredDiff / data.length; // Population variance. For sample use (data.length - 1)
};

/**
 * Calculates the sample variance of an array of numbers.
 * @param {number[]} data 
 * @returns {number}
 */
export const calculateSampleVariance = (data) => {
  if (!data || data.length <= 1) return 0;
  
  const mean = calculateMean(data);
  const squaredDifferences = data.map(val => Math.pow(val - mean, 2));
  
  const sumSquaredDiff = squaredDifferences.reduce((acc, val) => acc + val, 0);
  
  return sumSquaredDiff / (data.length - 1); 
};
