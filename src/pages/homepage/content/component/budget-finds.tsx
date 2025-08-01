import React from "react";
import BudgetFindsCard from "./budget-finds-card";

function BudgetFinds() {
  return (
    <div>
      <h1 className="text-4xl font-semibold text-center">Budget Finds</h1>
      <div className="flex w-full  justify-center gap-8 mt-8">
        <BudgetFindsCard price="299" />
        <BudgetFindsCard price="499" />
        <BudgetFindsCard price="799" />

        <div className="cursor-pointer flex flex-col  text-white text-6xl font-bold w-[250px] h-[200px] items-center justify-center   bg-[#1d3b25] rounded-t-4xl hover:shadow-[0px_1px_10px_black] hover:mt-[-8px] transition-all duration-300 ease-in-out">
          <span className="">VALUE</span>
          <span>PACK</span>
          <span className="text-4xl">COMBO</span>
        </div>
      </div>
    </div>
  );
}

export default BudgetFinds;
