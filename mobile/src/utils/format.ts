/** "₱3,400.00" (peso sign, thousands commas, two decimals) as on the High-Fidelity screens. */
export function formatPeso(amount: number) {
  return `₱${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}
