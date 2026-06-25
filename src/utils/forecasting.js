/**
 * Calculates a simple moving average.
 * @param {number[]} data - Array of chronological numeric data
 * @param {number} windowSize - Number of periods to average
 * @returns {number[]} Array of moving averages (first windowSize-1 elements will be null)
 */
export const calculateMovingAverage = (data, windowSize) => {
  if (!data || data.length < windowSize) return Array(data?.length || 0).fill(null);

  const result = [];
  for (let i = 0; i < windowSize - 1; i++) {
    result.push(null);
  }

  for (let i = windowSize - 1; i < data.length; i++) {
    const window = data.slice(i - windowSize + 1, i + 1);
    const sum = window.reduce((acc, val) => acc + val, 0);
    result.push(sum / windowSize);
  }

  return result;
};

/**
 * Calculates simple linear regression: y = mx + b
 * @param {number[]} xValues 
 * @param {number[]} yValues 
 * @returns {Object} { slope (m), intercept (b), predict(x) }
 */
export const calculateLinearRegression = (xValues, yValues) => {
  if (!xValues || !yValues || xValues.length !== yValues.length || xValues.length === 0) {
    return { slope: 0, intercept: 0, predict: () => 0 };
  }

  const n = xValues.length;
  const sumX = xValues.reduce((acc, val) => acc + val, 0);
  const sumY = yValues.reduce((acc, val) => acc + val, 0);

  const sumXY = xValues.reduce((acc, val, i) => acc + (val * yValues[i]), 0);
  const sumXX = xValues.reduce((acc, val) => acc + (val * val), 0);

  const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;

  return {
    slope,
    intercept,
    predict: (x) => slope * x + intercept
  };
};
