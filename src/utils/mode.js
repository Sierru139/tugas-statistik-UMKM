/**
 * Calculates the mode(s) of an array of numbers or strings.
 * @param {Array} data 
 * @returns {Array} Array of mode(s)
 */
export const calculateMode = (data) => {
  if (!data || data.length === 0) return [];
  
  const frequency = {};
  let maxFreq = 0;
  
  data.forEach(item => {
    frequency[item] = (frequency[item] || 0) + 1;
    if (frequency[item] > maxFreq) {
      maxFreq = frequency[item];
    }
  });
  
  const modes = [];
  for (const item in frequency) {
    if (frequency[item] === maxFreq) {
      // Try to parse as number if the original data was numbers
      const num = Number(item);
      modes.push(isNaN(num) ? item : num);
    }
  }
  
  // If every item appears the same number of times, there might be no mode theoretically, 
  // but in basic stats returning all or none depends on context. We'll return all that have maxFreq.
  return modes;
};
