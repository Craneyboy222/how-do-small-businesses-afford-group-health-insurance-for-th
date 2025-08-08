export function capitalizeFirstLetter(string: string): string {
  try {
    return string.charAt(0).toUpperCase() + string.slice(1);
  } catch (error) {
    console.error(`Failed to capitalize string: ${error.message}`);
    throw new Error('String capitalization failed');
  }
}

export function truncateString(string: string, length: number): string {
  try {
    return string.length > length ? string.substring(0, length) + '...' : string;
  } catch (error) {
    console.error(`Failed to truncate string: ${error.message}`);
    throw new Error('String truncation failed');
  }
}
