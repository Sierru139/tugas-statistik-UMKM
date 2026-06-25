import { calculateVariance, calculateSampleVariance } from './variance';

/**
 * Calculates the population standard deviation of an array of numbers.
 * @param {number[]} data 
 * @returns {number}
 */
export const calculateStdDeviation = (data) => {
  return Math.sqrt(calculateVariance(data));
};

/**
 * Calculates the sample standard deviation of an array of numbers.
 * @param {number[]} data 
 * @returns {number}
 */
export const calculateSampleStdDeviation = (data) => {
  return Math.sqrt(calculateSampleVariance(data));
};
