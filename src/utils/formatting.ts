import { format } from 'date-fns';

export function formatDate(date: Date, formatString: string): string {
  try {
    return format(date, formatString);
  } catch (error) {
    console.error(`Failed to format date: ${error.message}`);
    throw new Error('Date formatting failed');
  }
}

export function formatNumber(value: number, decimals: number = 2): string {
  try {
    return value.toFixed(decimals);
  } catch (error) {
    console.error(`Failed to format number: ${error.message}`);
    throw new Error('Number formatting failed');
  }
}
