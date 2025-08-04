import VidoeStreamingCard from "./video-streaming-card";

function SustainableLivingCardsContainer() {
  return (
    <div>
      {" "}
      <h1 className="text-4xl font-bold text-center">
        &#x23;SustainableLiving 🌿 #ConsciousLiving
      </h1>
      <div className="mt-8 flex justify-center gap-4">
        <VidoeStreamingCard
          videoSrc="/vidoes/bottle.mp4"
          details="Bomboo thurmose (450ml)"
          imageSrc="/vidoes/productImages/bottle.jpg"
          discountPrice={79}
          originalPrice={890}
        />
        <VidoeStreamingCard
          videoSrc="/vidoes/bottle.mp4"
          details="Bomboo thurmose (450ml)"
          imageSrc="/vidoes/productImages/bottle.jpg"
          discountPrice={233}
          originalPrice={793}
        />
        <VidoeStreamingCard
          videoSrc="/vidoes/bottle.mp4"
          details="Bomboo thurmose (450ml)"
          imageSrc="/vidoes/productImages/bottle.jpg"
          discountPrice={249}
          originalPrice={1010}
        />
        <VidoeStreamingCard
          videoSrc="/vidoes/bottle.mp4"
          details="Bomboo thurmose (450ml)"
          imageSrc="/vidoes/productImages/bottle.jpg"
          discountPrice={391}
          originalPrice={720}
        />
        <VidoeStreamingCard
          videoSrc="/vidoes/bottle.mp4"
          details="Bomboo thurmose (450ml)"
          imageSrc="/vidoes/productImages/bottle.jpg"
          discountPrice={739}
          originalPrice={400}
        />
      </div>
    </div>
  );
}

export default SustainableLivingCardsContainer;
