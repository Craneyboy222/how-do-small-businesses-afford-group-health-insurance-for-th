import { differenceInDays, addDays } from 'date-fns';

export function calculateDateDifference(startDate: Date, endDate: Date): number {
  try {
    return differenceInDays(endDate, startDate);
  } catch (error) {
    console.error(`Failed to calculate date difference: ${error.message}`);
    throw new Error('Date difference calculation failed');
  }
}

export function addDaysToDate(date: Date, days: number): Date {
  try {
    return addDays(date, days);
  } catch (error) {
    console.error(`Failed to add days to date: ${error.message}`);
    throw new Error('Adding days to date failed');
  }
}
