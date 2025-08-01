import React from "react";
import BestSelloingProductCard from "./best-selling-product-card";

function BestSellingAcrossBrands() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-center">
        Best Selling Across Brands
      </h1>
      <div>
        <BestSelloingProductCard />
      </div>
    </div>
  );
}

export default BestSellingAcrossBrands;
