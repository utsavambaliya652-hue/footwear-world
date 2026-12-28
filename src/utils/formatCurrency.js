export function formatCurrency(amount, currency = 'INR', locale = 'en-IN') {
  const numericAmount = Number(amount)
  if (Number.isNaN(numericAmount)) return '₹0.00'
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(numericAmount)
}
