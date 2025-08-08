/* Object utilities */

export const deepClone = (obj: any): any => {
  try {
    return JSON.parse(JSON.stringify(obj));
  } catch (error) {
    console.error('Error cloning object:', error);
    throw new Error('Failed to clone object');
  }
};

export const mergeObjects = (target: any, source: any): any => {
  try {
    return { ...target, ...source };
  } catch (error) {
    console.error('Error merging objects:', error);
    throw new Error('Failed to merge objects');
  }
};