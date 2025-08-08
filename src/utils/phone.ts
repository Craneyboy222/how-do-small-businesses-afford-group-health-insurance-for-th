/* Phone utilities */

import phone from 'phone';

export const formatPhoneNumber = (number: string, country: string = 'USA'): string | null => {
  try {
    const result = phone(number, { country });
    if (result.length === 0) {
      throw new Error('Invalid phone number');
    }
    return result[0];
  } catch (error) {
    console.error('Error formatting phone number:', error);
    return null;
  }
};