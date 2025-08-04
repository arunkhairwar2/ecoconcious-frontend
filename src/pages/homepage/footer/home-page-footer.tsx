import React from "react";
import { CiLinkedin } from "react-icons/ci";
import { FaInstagram } from "react-icons/fa";
import { FiYoutube } from "react-icons/fi";
import { RiFacebookCircleLine } from "react-icons/ri";

function HomePageFooter() {
  return (
    <div className="h-100 bg-[#0f2e16] flex justify-center gap-[10%]  py-8 px-10">
      <div className="flex flex-col  gap-4 pl-8 w-[20%]">
        <div className="w-[80%]">
          <img src="public\navigationSvg\Ecoconsious_logo.svg" alt="" />
        </div>
        <ul className="text-white font-medium flex flex-col gap-1">
          <li>About Us</li>
          <li>Contact Us</li>
          <li>Privacy Policy</li>
          <li>Sustainability</li>
          <li>Blogs</li>
          <li>Contact</li>
        </ul>
      </div>
      <div className="flex flex-col gap-4 justify-start w-[20%]">
        <span className="font-bold text-amber-100 text-xl">Categoreis</span>
        <ul className="text-white font-medium flex flex-col gap-1">
          <li>Drinkware</li>
          <li>Hair Care Essentials</li>
          <li>Bamboo Tissures & Towel</li>
          <li>Bath & Body</li>
        </ul>
      </div>
      <div className="flex flex-col gap-4  w-135">
        <span className="font-bold text-amber-100 text-xl">Join Our Tribe</span>
        <div className="flex flex-col w-fit gap-4">
          <span className="text-white ">
            Enter your email below to stay updated about our new collections,
            in-store surprises, pop-ups, events and more.
          </span>

          <div className="flex bg-[#d9e2cb] h-12  pl-3 w-full rounded-r-xs">
            <input
              type="email"
              placeholder="example@domain.com "
              className="flex-1 outline-none"
            />
            <button className="bg-[#FCF9E1] w-[20%] h-full  font-bold rounded-r-md ">
              Sign Up
            </button>
          </div>
          <div className=" flex justify-between">
            <div>
              <span className="text-xl font-bold text-white">Follow us on</span>
              <div className="text-white flex gap-1 text-2xl mt-2">
                <FaInstagram />
                <CiLinkedin />
                <RiFacebookCircleLine />
                <FiYoutube />
              </div>
            </div>

            <div className="w-[25%] flex gap-4 justify-end">
              <img
                className="w-12 mb-[-4px]"
                src="https://cdn.shopify.com/s/files/1/0717/1538/9660/files/Vegan_8c5fb08d-99b6-4adf-b749-ed2932306e5d.png?v=1730103952"
                alt=""
              />
              <img
                className="w-12"
                src="https://cdn.shopify.com/s/files/1/0717/1538/9660/files/Cruelty_Free_2-latest.png?v=1730107880"
                alt=""
              />
            </div>
          </div>
          <span className="text-white">
            Copyright ©Amwoodo Eco Products Private Limited. All Rights
            Reserved.
          </span>
        </div>
      </div>
    </div>
  );
}

export default HomePageFooter;
