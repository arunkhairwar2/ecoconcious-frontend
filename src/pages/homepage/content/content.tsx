import BestSellingAcrossBrands from "./best-selling-accross-brands/best-selling-accross-brands";
import BudgetFinds from "./component/budget-finds";
import ConciouslyCraftedcollection from "./component/consiously-crafted-collection";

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
    </div>
  );
}

export default HompageContent;
