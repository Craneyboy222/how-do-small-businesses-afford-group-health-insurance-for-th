export function uniqueArray<T>(array: T[]): T[] {
  try {
    return Array.from(new Set(array));
  } catch (error) {
    console.error(`Failed to get unique array: ${error.message}`);
    throw new Error('Unique array generation failed');
  }
}

export function flattenArray<T>(array: T[][]): T[] {
  try {
    return array.reduce((acc, val) => acc.concat(val), []);
  } catch (error) {
    console.error(`Failed to flatten array: ${error.message}`);
    throw new Error('Array flattening failed');
  }
}
