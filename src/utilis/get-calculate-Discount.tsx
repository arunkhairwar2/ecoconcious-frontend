export const getCalculatedDiscount = ({
  originalPrice,
  priceAfterDiscount,
}: {
  originalPrice: number;
  priceAfterDiscount: number;
}) => {
  if (priceAfterDiscount <= 0) return 0;

  const calculatedDiscount: number =
    ((originalPrice - priceAfterDiscount) / originalPrice) * 100;
  return Math.round(calculatedDiscount);
};
