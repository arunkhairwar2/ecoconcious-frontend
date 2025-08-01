import { CiShoppingCart } from "react-icons/ci";
import { FaRegHeart, FaRegUser } from "react-icons/fa";
import { IoSearch } from "react-icons/io5";

function NavigationHeader() {
  return (
    <div className="flex px-20 py-2  justify-between">
      {/* all SVG images */}
      <div className="flex max-w-[70%] items-center  gap-10 ">
        <div className="w-[25%] ">
          <img src="/navigationSvg/Ecoconsious_logo.svg" alt="logo" />
        </div>
        <div className="flex gap-10 mt-5 max-w-full">
          <div className="w-20 mt-[-6px]">
            <img src="/navigationSvg/Imeco.svg" alt="imceo" />
          </div>
          <div className="w-25">
            <img src="/navigationSvg/Dencrus.svg" alt="dencrus" />
          </div>
          <div className="w-25">
            <img src="/navigationSvg/Shaveco.svg" alt="shaveco" />{" "}
          </div>
        </div>
      </div>

      {/* search & icons */}
      <div className="flex gap-8 items-center">
        <div className="bg-white h-10 w-80 rounded-4xl flex items-center gap-2 px-4">
          <IoSearch color="green" />
          <input
            className="w-[80%] outline-none"
            type="text"
            placeholder="Search your product here..."
          />
        </div>
        <div className="text-white flex gap-5">
          <FaRegUser size={25} />
          <FaRegHeart size={25} />
          <CiShoppingCart size={30} />
        </div>
      </div>
    </div>
  );
}

export default NavigationHeader;
