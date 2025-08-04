import { Button } from "@mui/material";
import { useEffect, useState } from "react";
import { LiaStarSolid } from "react-icons/lia";
import { VscVerifiedFilled } from "react-icons/vsc";
import PoppingDiscountBadge from "./PoppingDiscountBadge";

type CardParams = {
  originalPrice: number;
  discountPrice?: number;
  rating: string;
  reviewCount: string;
  imgDefault: string;
  imgOnHover?: string;
  title: string;
  description: string;
};

function BestSelloingProductCard(params: CardParams) {
  const [image, setImage] = useState(
    "/best-selling-produt-image/towel-before.jpg"
  );
  const [discount, setDiscount] = useState(0);
  const discountPrice = params.discountPrice ?? 0;

  useEffect(() => {
    if (discountPrice > 0) {
      const calculatedDiscount: number =
        ((params.originalPrice - discountPrice) / params.originalPrice) * 100;
      setDiscount(Math.round(calculatedDiscount));
    }
  }, [params.originalPrice, params.discountPrice]);

  return (
    <div
      onMouseEnter={() =>
        setImage("/best-selling-produt-image/towel-after.jpg")
      }
      onMouseLeave={() =>
        setImage("/best-selling-produt-image/towel-before.jpg")
      }
      className=" flex flex-col w-80  hover:hover:mt-[-8px] transition-all duration-300 ease-in-out cursor-pointer "
    >
      <div>
        <img className="w-80 rounded-t-2xl " src={image} alt="" />
      </div>
      <div className="pt-2 pb-4 px-3 bg-white">
        <div className="flex gap-2">
          <div className="border flex items-center gap-1 px-1 bg-[#0f2e16] text-white font-semibold ">
            <LiaStarSolid />
            <span>{params.rating}</span>
          </div>

          <div className="border border-green-950 px-2 flex items-center gap-1">
            <VscVerifiedFilled />
            <span className="pb-[2px]">{params.reviewCount} review</span>
          </div>
        </div>
        <div className="flex flex-col gap-1 py-2">
          <p className="w-[92%] font-semibold leading-4 text-[15px]">
            {params.title}
          </p>
          <p className="font-bold text-[#969696] text-xs w-[91%]">
            {params.description}
          </p>
        </div>
        <div className="font-sans flex gap-4 items-center">
          <span className="font-bold text-xl">
            {" "}
            &#8377;{discount > 0 ? params.discountPrice : params.originalPrice}
          </span>
          {discount > 0 && (
            <span className="line-through font-semibold text-[#969696] text-xs">
              {" "}
              &#8377; {params.originalPrice.toFixed(2)}
            </span>
          )}
          {discount > 0 && <PoppingDiscountBadge discount={discount} />}
        </div>

        <button className="text-center w-full bg-[#0f2e16] rounded-[4px] py-2 text-white mt-3 font-semibold">
          ADD TO CART
        </button>
      </div>
    </div>
  );
}

export default BestSelloingProductCard;
