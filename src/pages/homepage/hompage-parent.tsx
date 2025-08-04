import HompageContent from "./content/content";
import DiscountBadge from "./DiscountBadge";
import FooterLogo from "./footer/footer-logo";
import HomePageFooter from "./footer/home-page-footer";
import HomePageStickyFooter from "./home-page-sticky-footer";
import NavigationBar from "./navigation/navigation-parent";
import ProductBannerParent from "./product-banner/product-banner-parent";

function HomePage() {
  return (
    <div className="max-w-screen">
      <div>
        <DiscountBadge />
      </div>
      <div className="sticky top-0 z-999">
        <NavigationBar />
      </div>
      <div>
        <ProductBannerParent />
      </div>
      <div>
        <HompageContent />
      </div>
      <div>
        <HomePageFooter />
      </div>
      <div>
        <FooterLogo />
      </div>
      <footer className="sticky bottom-0 z-999">
        <HomePageStickyFooter />
      </footer>
    </div>
  );
}

export default HomePage;
