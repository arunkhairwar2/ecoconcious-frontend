function BestSelloingProductCard() {
  return (
    <div className="border border-red-500 flex flex-col w-80 ">
      <div>
        <img
          className="w-80 rounded-t-2xl"
          src="public\best-selling-produt-image\towel-before.jpg"
          alt=""
        />
      </div>
      <div className="pt-2 pb-4 pl-2">
        <div className="flex gap-1">
          <span className="border">4.54</span>
          <div className="border">
            <span> 18 review</span>
          </div>
        </div>
        <div className="flex flex-col gap-1 py-2">
          <p className="w-[92%] font-semibold leading-4 text-[15px]">
            Bamboo Kitchen Towel Roll - Ultra-Soft & Absorbent (20 sheets)
          </p>
          <p className="font-bold text-[#969696] text-xs w-[91%]">
            Ultra-Absorbent | Reusable 2000 times | Durable &amp; soft |
            Eco-friendly | Bamboo Fiber
          </p>
        </div>
        <div className="font-sans flex gap-4 items-center">
          <span className="font-bold text-xl"> &#8377;149.00</span>
          <span className="line-through font-semibold text-[#969696] text-xs">
            {" "}
            &#8377;399.00
          </span>
          <span className="border py-0.5 px-1.5 bg-gray-100 rounded-[10px]">
            63% OFF
          </span>
        </div>
      </div>
    </div>
  );
}

export default BestSelloingProductCard;
