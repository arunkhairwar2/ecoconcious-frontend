import React from "react";

function BudgetFindsCard({ style, price }: { style?: string; price: string }) {
  return (
    <div
      className={`cursor-pointer flex  flex-col  text-white text-6xl font-bold w-[250px] h-[200px] items-center justify-center  bg-[#1d3b25] rounded-t-4xl  hover:shadow-[0px_1px_10px_black]  hover:mt-[-8px] transition-all duration-300 ease-in-out ${style}`}
    >
      <span className="">UNDER</span>
      <span>&#8377;{price}</span>
    </div>
  );
}

export default BudgetFindsCard;
