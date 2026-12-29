export const lakh = v => v == null ? 'Not available' : `₹${v.toLocaleString('en-IN', { maximumFractionDigits: 2 })} L`;
export const pct = v => v == null ? 'Not available' : `${v > 0 ? '+' : ''}${v.toFixed(1)}%`;
export const date = d => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
