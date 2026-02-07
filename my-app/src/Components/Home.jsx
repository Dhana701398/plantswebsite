import { useState, useEffect } from "react";
import { memo } from "react";

const Home = () => {

  const images = [
    "https://static.vecteezy.com/system/resources/thumbnails/037/899/099/small_2x/ai-generated-set-of-small-vases-with-aromatic-plants-for-cooking-or-other-uses-healthy-life-photo.jpg",
    "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
    "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735"
  ];

  const [index, setIndex] = useState(0);

 
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setIndex((prev) => (prev + 1) % images.length);
  //   }, 2000);

  //   return () => clearInterval(interval);
  // }, []);

  const prevSlide = () => {
    setIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setIndex((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div id="home">
      <div className="relative text-white font-serif mt-3">

      
        <img
          src={images[index]}
          alt="slide"
          className="w-full h-[700px] object-cover"
        />

    
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-4 z-10">
          <h1 className="text-5xl md:text-6xl font-bold">
            Fresh & Natural Living
          </h1>
          <p className="mt-4 text-3xl">
            Bringing nature closer to your home with aromatic herbs and healthy vibes.
          </p>
        </div>

    
        <button
          onClick={prevSlide}
          className="absolute top-[50%] left-7  z-20 text-xl bg-black/60 text-white px-4 py-2 rounded-full hover:bg-black"
        >
          ❮
        </button>

       
        <button
          onClick={nextSlide}
          className="absolute top-[50%] right-7  z-20 text-xl bg-black/60 text-white px-4 py-2 rounded-full hover:bg-black"
        >
          ❯
        </button>

      </div>
      
    </div>
  );
};

export default memo(Home);
