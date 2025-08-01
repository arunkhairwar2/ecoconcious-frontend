import ConcioslyCraftedImage from "./conciously-crafted-image";

function ConciouslyCraftedcollection() {
  return (
    <div className="flex  flex-col items-center gap-8">
      <h1 className="text-4xl font-semibold text-center">
        Cosiously Crafted. Naturally Better
      </h1>
      <div className="flex flex-col gap-4">
        <div className="flex justify-center gap-4">
          <ConcioslyCraftedImage imageSrc="public\conciouslyCraftedImages\Hair_Care_Essentials.webp" />
          <ConcioslyCraftedImage imageSrc="public\conciouslyCraftedImages\Hair_Care_Essentials.webp" />
          <ConcioslyCraftedImage imageSrc="public\conciouslyCraftedImages\Hair_Care_Essentials.webp" />
        </div>
        <div className="flex justify-center gap-4">
          <ConcioslyCraftedImage imageSrc="public\conciouslyCraftedImages\Hair_Care_Essentials.webp" />
          <ConcioslyCraftedImage
            style="w-[51%]"
            imageSrc="public\conciouslyCraftedImages\Artboard.webp"
          />
        </div>
      </div>
    </div>
  );
}

export default ConciouslyCraftedcollection;
