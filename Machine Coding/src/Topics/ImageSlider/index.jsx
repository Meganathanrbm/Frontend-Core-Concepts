import React, { useEffect, useState } from "react";

// 1. create a simpel without logic things
// then apply the logic button click change the image by maintaining the active state
// * can also done by using css - parent display flex and child  transform translateX(-(100 * i)%)
// the active state will change by setinterval and manuall by button click
// clean up the intervals


const images = [
  {
    id: 1,
    url: "https://picsum.photos/id/1015/600/400",
    alt: "Mountain lake scenery",
  },
  {
    id: 2,
    url: "https://picsum.photos/id/1025/600/400",
    alt: "Cute dog portrait",
  },
  {
    id: 3,
    url: "https://picsum.photos/id/1035/600/400",
    alt: "Dense forest with sunlight",
  },
  {
    id: 4,
    url: "https://picsum.photos/id/1045/600/400",
    alt: "City skyline during golden hour",
  },
  {
    id: 5,
    url: "https://picsum.photos/id/1055/600/400",
    alt: "Desert road in the sunset",
  },
];

function ImageSlider() {
  const [activeSlide, setActiveSlide] = useState(0);
  const handleNext = () => {
    setActiveSlide((prev) => (prev >= images.length - 1 ? 0 : prev + 1));
  };
  const handlePrev = () => {
    setActiveSlide((prev) => (prev <= 0 ? images.length - 1 : prev - 1));
  };
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 6000);

    return () => clearInterval(interval);
  }, []);
  return (
    <div className="w-full h-full flex justify-center items-center">
      <div className="w-full max-w-3xl p-4 bg-slate-100 rounded-md shadow">
        <h2 className="text-center">ImageSlider</h2>
        <div className="flex items-center flex-col relative justify-center">
          <img
            src={images[activeSlide].url}
            alt={images[activeSlide].alt}
            className="w-[500px] h-[400px] object-cover rounded-md"
          />
          <p>{images[activeSlide].alt}</p>
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-amber-200 rounded-md border border-amber-500 hover:bg-amber-300 transition"
          >
            Prev
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-amber-200 rounded-md border border-amber-500 hover:bg-amber-300 transition"
          >
            Next
          </button>
        </div>
        {/* Optional Slide Indicators */}
        <div className="flex justify-center mt-4 gap-2">
          {images.map((_, i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full ${
                i === activeSlide ? "bg-amber-600" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
        <div className=" w-[500px] overflow-hidden m-auto h-[500px] relative">
          <div
            className="flex  transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${activeSlide * 100}%)` }}
          >
            {images.map((img) => (
              <img
                key={img.id}
                src={img.url}
                alt={img.alt}
                className="w-[500px] h-[500px] flex-shrink-0 object-cover"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ImageSlider;
