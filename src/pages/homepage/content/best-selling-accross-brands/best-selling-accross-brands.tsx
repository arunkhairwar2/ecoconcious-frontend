import React from "react";
import BestSelloingProductCard from "./best-selling-product-card";

function BestSellingAcrossBrands() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-center">
        Best Selling Across Brands
      </h1>
      <div className="flex justify-center gap-5 mt-8">
        <BestSelloingProductCard
          title="Bamboo Kitchen Towel Roll - Ultra-Soft & Absorbent (20 sheets)"
          description="Ultra-Absorbent | Reusable 2000 times | Durable &amp; soft |
            Eco-friendly | Bamboo Fiber"
          originalPrice={399}
          discountPrice={449}
          imgDefault="/best-selling-produt-image/towel-before.jpg"
          rating="2.89"
          reviewCount="49"
          imgOnHover="/best-selling-produt-image/towel-after.jpg"
        />
        <BestSelloingProductCard
          title="Bamboo Kitchen Towel Roll - Ultra-Soft & Absorbent (20 sheets)"
          description="Ultra-Absorbent | Reusable 2000 times | Durable &amp; soft |
            Eco-friendly | Bamboo Fiber"
          originalPrice={599}
          discountPrice={449}
          imgDefault="/best-selling-produt-image/towel-before.jpg"
          rating="2.89"
          reviewCount="49"
          imgOnHover="/best-selling-produt-image/towel-after.jpg"
        />
        <BestSelloingProductCard
          title="Bamboo Kitchen Towel Roll - Ultra-Soft & Absorbent (20 sheets)"
          description="Ultra-Absorbent | Reusable 2000 times | Durable &amp; soft |
            Eco-friendly | Bamboo Fiber"
          originalPrice={999}
          discountPrice={449}
          imgDefault="/best-selling-produt-image/towel-before.jpg"
          rating="2.89"
          reviewCount="49"
          imgOnHover="/best-selling-produt-image/towel-after.jpg"
        />
        <BestSelloingProductCard
          title="Bamboo Kitchen Towel Roll - Ultra-Soft & Absorbent (20 sheets)"
          description="Ultra-Absorbent | Reusable 2000 times | Durable &amp; soft |
            Eco-friendly | Bamboo Fiber"
          originalPrice={399}
          discountPrice={449}
          imgDefault="/best-selling-produt-image/towel-before.jpg"
          rating="2.89"
          reviewCount="49"
          imgOnHover="/best-selling-produt-image/towel-after.jpg"
        />
      </div>
    </div>
  );
}

export default BestSellingAcrossBrands;
