export function formatCurrency(amount: number, currency: string = 'USD'): string {
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
  } catch (error) {
    console.error(`Failed to format currency: ${error.message}`);
    throw new Error('Currency formatting failed');
  }
}
