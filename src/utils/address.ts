/* Address utilities */

export const validatePostalCode = (postalCode: string, country: string = 'US'): boolean => {
  const regexPatterns: { [key: string]: RegExp } = {
    US: /^\d{5}(-\d{4})?$/,
    CA: /^[A-Za-z]\d[A-Za-z] \d[A-Za-z]\d$/
  };
  const regex = regexPatterns[country];
  if (!regex) {
    console.error('No regex pattern found for country:', country);
    return false;
  }
  return regex.test(postalCode);
};