import Marquee from "react-fast-marquee";
import DiscountTextGroup from "./discountTextGroup";

function DiscountBadge() {
  return (
    <div>
      <Marquee
        speed={60}
        direction="left"
        pauseOnHover={true}
        className=" bg-green-50  w-full h-8 items-center"
      >
        <DiscountTextGroup />
        <DiscountTextGroup />
      </Marquee>
    </div>
  );
}

export default DiscountBadge;
