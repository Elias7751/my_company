// أدوات المساعدة والتنسيق
export const formatPrice = (amount) => {
  if (amount === undefined || amount === null) return '0 ر.ي';
  return `${Number(amount).toLocaleString('ar-YE')} ر.ي`;
};

export const calculateDiscount = (oldPrice, currentPrice) => {
  if (!oldPrice || oldPrice <= currentPrice) return 0;
  return Math.round(((oldPrice - currentPrice) / oldPrice) * 100);
};

export const truncateText = (text, maxLength = 80) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};