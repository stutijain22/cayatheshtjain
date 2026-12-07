// Rupee formatting for the calculators.
export const inr = (n) => `₹${Math.round(Number(n) || 0).toLocaleString('en-IN')}`;

/** Indian short form: ₹12.4 L, ₹3.2 Cr */
export const inrShort = (n) => {
    const v = Math.round(Number(n) || 0);
    if (Math.abs(v) >= 1e7) return `₹${(v / 1e7).toFixed(2).replace(/\.?0+$/, '')} Cr`;
    if (Math.abs(v) >= 1e5) return `₹${(v / 1e5).toFixed(2).replace(/\.?0+$/, '')} L`;
    return inr(v);
};

/** Rupees with paise when needed (prices, per-share amounts): ₹0.5 → ₹0.50, ₹20 → ₹20 */
export const inrPrice = (n) => {
    const v = Number(n) || 0;
    return `₹${v.toLocaleString('en-IN', { minimumFractionDigits: Number.isInteger(v) ? 0 : 2, maximumFractionDigits: 2 })}`;
};
