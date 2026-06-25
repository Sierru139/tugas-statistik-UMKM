/**
 * Calculates probability of an event given occurrences and total space.
 * @param {number} eventCount 
 * @param {number} totalCount 
 * @returns {number} Probability between 0 and 1
 */
export const calculateProbability = (eventCount, totalCount) => {
  if (totalCount === 0) return 0;
  return eventCount / totalCount;
};

/**
 * Calculates Union Probability P(A ∪ B) = P(A) + P(B) - P(A ∩ B)
 */
export const calculateUnionProbability = (probA, probB, probAIntersectB) => {
  return probA + probB - probAIntersectB;
};

/**
 * Calculates Conditional Probability P(A|B) = P(A ∩ B) / P(B)
 */
export const calculateConditionalProbability = (probAIntersectB, probB) => {
  if (probB === 0) return 0;
  return probAIntersectB / probB;
};
