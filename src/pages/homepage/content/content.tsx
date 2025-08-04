import BestSellingAcrossBrands from "./best-selling-accross-brands/best-selling-accross-brands";
import BudgetFinds from "./budget_finds/budget-finds";
import BuzzWorthTalkingAbout from "./buzz_worth_talking_about/buzz-worth";
import ConciouslyCraftedcollection from "./consciously_crafted_naturally_better/consiously-crafted-collection";
import SustainableLivingCardsContainer from "./sustainableLiving_conciousLiving/sustainable-living-card-container";

function HompageContent() {
  return (
    <div className="flex flex-col gap-8">
      <div className="mt-8">
        <ConciouslyCraftedcollection />
      </div>
      <div>
        <BudgetFinds />
      </div>
      <div>
        <BestSellingAcrossBrands />
      </div>
      <div>
        <SustainableLivingCardsContainer />
      </div>
      <div>
        <BuzzWorthTalkingAbout />
      </div>
    </div>
  );
}

export default HompageContent;
