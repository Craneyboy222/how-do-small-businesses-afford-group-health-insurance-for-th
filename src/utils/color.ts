/* Color utilities */

export const hexToRgb = (hex: string): { r: number; g: number; b: number } | null => {
  try {
    if (!/^#([0-9A-F]{3}){1,2}$/i.test(hex)) {
      throw new Error('Invalid HEX format');
    }
    let c = hex.substring(1).split('');
    if (c.length === 3) {
      c = [c[0], c[0], c[1], c[1], c[2], c[2]];
    }
    const r = parseInt(c.slice(0, 2).join(''), 16);
    const g = parseInt(c.slice(2, 4).join(''), 16);
    const b = parseInt(c.slice(4, 6).join(''), 16);
    return { r, g, b };
  } catch (error) {
    console.error('Error converting HEX to RGB:', error);
    return null;
  }
};