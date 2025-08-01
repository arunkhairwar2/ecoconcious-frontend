import React from "react";

function NavigationFooter() {
  return (
    <div className="flex w-full items-center justify-center py-2 ">
      <div className="flex gap-8 items-center   cursor-pointer w-fit ">
        <div className="w-25 ">
          <img
            src="public/navigationSvg/PlasticFreeJuly_Desktop.webp"
            alt="earth friendly edit"
          />
        </div>
        <p className="navLink">Shop All</p>
        <p className="navLink">Drinkware</p>
        <p className="navLink">Hair Care Essentials</p>
        <p className="navLink">Oral Care</p>
        <p className="navLink">Bamboo Tissues & Towel</p>
        <p className="navLink">Bath & Body</p>
        <p className="navLink">Others</p>
      </div>
    </div>
  );
}

export default NavigationFooter;
