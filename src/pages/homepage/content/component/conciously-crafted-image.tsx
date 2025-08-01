function ConcioslyCraftedImage({
  imageSrc,
  style,
}: {
  imageSrc: string;
  style?: string;
}) {
  return (
    <div className={`w-[25%] ${style}`}>
      <img className="rounded-2xl" src={imageSrc} alt="" />
    </div>
  );
}

export default ConcioslyCraftedImage;
