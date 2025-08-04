import React, { useEffect, useState } from "react";

function PoppingDiscountBadge({ discount }: { discount: number }) {
  const [popping, setPopping] = useState(false);

  useEffect(() => {
    const interval_id = setInterval(() => {
      setPopping(true);
      setTimeout(() => setPopping(false), 200);
    }, 500);
    return () => clearInterval(interval_id);
  }, []);

  return (
    <span
      className={`relative border border-green-950 py-0.5 px-1.5  bg-gray-100 rounded-[10px] transition-all duration-300 ease-in-out text-[#0f2e16]  z-0
        ${popping ? "scale-82 shadow-xl" : "scale-80 shadow-md"}`}
    >
      {discount}% OFF
    </span>
  );
}

export default PoppingDiscountBadge;
