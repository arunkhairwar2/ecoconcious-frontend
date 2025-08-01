import { useEffect, useState } from "react";

function ProductBannerParent() {
  const images = [
    "/productBanner/banner-1.webp",
    "/productBanner/banner-2.webp",
    "/productBanner/banner-3.webp",
    "/productBanner/banner-4.webp",
  ];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 2000);

    return () => clearInterval(intervalId);
  }, [images.length]);

  return (
    <div>
      <div
        className="cursor-pointer "
        // style={{ backgroundImage: `url(${images[currentIndex]})` }}
      >
        <img
          className="w-full"
          src={images[currentIndex]}
          alt="productBanner"
        />
        {/* <Pagination count={4} /> */}
      </div>
    </div>
  );
}

export default ProductBannerParent;
