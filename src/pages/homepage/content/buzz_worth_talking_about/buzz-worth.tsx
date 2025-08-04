import Marquee from "react-fast-marquee";
import BuzzWorthMarqeeContent from "./buzz_worth_marquee_content";

function BuzzWorthTalkingAbout() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-center">
        Buzz Worth Talking About
      </h1>
      <div className="mx-20 mt-8 h-25 flex items-center">
        <Marquee pauseOnHover={true} speed={100}>
          <BuzzWorthMarqeeContent />
        </Marquee>
      </div>
    </div>
  );
}

export default BuzzWorthTalkingAbout;
