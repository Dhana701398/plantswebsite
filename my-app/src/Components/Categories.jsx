import { memo } from "react";
import { useNavigate } from "react-router-dom";

const Categories = () => {

  const navigate = useNavigate();

  const style =
    "flex items-center justify-center text-center text-sm sm:text-base md:text-lg font-serif \
     bg-green-500 text-white border border-white/40 \
     hover:bg-green-600 cursor-pointer transition duration-300 shadow-md hover:shadow-xl \
     rounded-full w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36";

  return (
    <section className="px-6 py-16 bg-gray-50">

    
      <h2 className="text-3xl md:text-4xl text-center font-semibold text-gray-800 mb-14">
        Categories
      </h2>

      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 max-w-6xl mx-auto">

        <div className={style} onClick={() => navigate("/products/indoor")}>
          Indoor
        </div>

        <div className={style} onClick={() => navigate("/products/outdoor")}>
          Outdoor
        </div>

        <div className={style} onClick={() => navigate("/products/succulents")}>
          Succulents
        </div>

        <div className={style} onClick={() => navigate("/products/floweringPlants")}>
          Flowering
        </div>

        <div className={style} onClick={() => navigate("/products/herbalPlants")}>
          Herbal
        </div>

      </div>

    </section>
  );
};

export default memo(Categories);
