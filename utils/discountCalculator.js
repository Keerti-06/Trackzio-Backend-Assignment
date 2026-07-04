const getTierDiscount = (subtotal) => {
  if (subtotal < 1000) return 0;
  if (subtotal < 3000) return 5;
  if (subtotal < 5000) return 10;
  return 15;
};

const round = (value) => Math.round(value * 100) / 100;

const calculateCheckout = (items) => {
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const uniqueProducts = new Set(items.map((item) => item.productId)).size;
  const uniqueCategories = new Set(items.map((item) => item.category)).size;

  const tierDiscount = getTierDiscount(subtotal);
  const diversityBonus = uniqueCategories >= 3 ? 2 : 0;
  const discountPercentage = tierDiscount + diversityBonus;

  const discountAmount = round((subtotal * discountPercentage) / 100);
  const flatDiscount = totalItems >= 5 ? 100 : 0;
  const savings = round(discountAmount + flatDiscount);
  const totalPayable = round(Math.max(0, subtotal - savings));

  return {
    totalItems,
    uniqueProducts,
    uniqueCategories,
    subtotal: round(subtotal),
    discountPercentage,
    flatDiscount,
    discountAmount,
    totalPayable,
    savings,
  };
};

module.exports = calculateCheckout;
