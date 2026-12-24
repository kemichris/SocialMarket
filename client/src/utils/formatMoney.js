
export const formatMoney = (value, currency = 'NGN') => {
  const amount = Number(value);

  if (!Number.isFinite(amount)) return '₦0.00';

  return `${currency === 'NGN' ? '₦' : currency} ${amount.toLocaleString(
    'en-NG',
    {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    },
  )}`;
};
