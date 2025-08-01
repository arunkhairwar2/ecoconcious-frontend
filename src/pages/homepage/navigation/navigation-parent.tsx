import NavigationFooter from "./navigation-footer";
import NavigationHeader from "./navigation-header";

function NavigationBar() {
  return (
    <div className="w-full bg-[#0f2e16] h-35 flex flex-col justify-between ">
      <div className="w-full ">
        <NavigationHeader />
      </div>
      <hr className="border border-white" />
      <div className="text-white">
        <NavigationFooter />
      </div>
    </div>
  );
}

export default NavigationBar;
