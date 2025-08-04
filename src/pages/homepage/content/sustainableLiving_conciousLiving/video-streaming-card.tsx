import React, { useEffect, useRef, useState } from "react";
import { getCalculatedDiscount } from "../../../../utilis/get-calculate-Discount";

type CardParams = {
  videoSrc: string;
  imageSrc: string;
  details: string;
  originalPrice: number;
  discountPrice?: number;
};
function VidoeStreamingCard(params: CardParams) {
  const vidoeRef = useRef<HTMLVideoElement>(null);
  const [isPreviewMode, setIsPreviewMode] = useState(true);
  const [discount, setDiscount] = useState(0);

  useEffect(() => {
    const video = vidoeRef.current;
    if (!video) return;
    const handleTimeUpdate = () => {
      if (isPreviewMode && video.currentTime >= 5) {
        video.currentTime = 0;
        video.play();
      }
    };
    video.addEventListener("timeupdate", handleTimeUpdate);
    return () => video.removeEventListener("timeupdate", handleTimeUpdate);
  }, [isPreviewMode]);

  const discountPrice = params.discountPrice ?? 0;
  useEffect(() => {
    if (discountPrice > 0) {
      const calculatedDiscount = getCalculatedDiscount({
        originalPrice: params.originalPrice,
        priceAfterDiscount: discountPrice,
      });
      setDiscount(Math.round(calculatedDiscount));
    }
  }, [params.originalPrice, params.discountPrice]);

  return (
    <div className="flex flex-col w-65 h-130  bg-white rounded-2xl">
      <div className="relative overflow-hidden h-[85%]">
        <video ref={vidoeRef} muted autoPlay className="rounded-t-2xl w-full">
          <source src={params.videoSrc} />
        </video>
      </div>
      <div className="w-[20%]   translate-x-[200%] mt-[-10%] z-10 scale-80 border-2 border-white">
        <img src={params.imageSrc} alt="bottle" />
      </div>
      <div className="font-sans flex flex-col items-center gap-2 h-[15%] py-4">
        <span className=" font-semibold text-[14pt] ">{params.details}</span>
        <div className="flex gap-4">
          <span className="font-bold">&#8377;{params.originalPrice}</span>
          {discount > 0 && (
            <span className="line-through text-gray-400">
              &#8377;{" "}
              {discount > 0 ? params.discountPrice : params.originalPrice}
            </span>
          )}
          {discount > 0 && (
            <span className="text-green-400">{discount}% off</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default VidoeStreamingCard;
