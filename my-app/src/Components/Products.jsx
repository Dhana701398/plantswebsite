import { memo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import data from "../data";

const Products = () => {

  const { category } = useParams();
  const navigate = useNavigate();

  const products = data?.[category];

  if (!products || products.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-semibold text-gray-600">
          No Products Found
        </h2>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pt-24 pb-16 px-4" id="products">

      <div className="text-center mb-14">
        <h2 className="text-4xl font-bold capitalize text-gray-800">
          {category.replace(/([A-Z])/g, " $1")} Plants
        </h2>
        <div className="w-20 h-1 bg-green-600 mx-auto mt-4"></div>
      </div>

     
      <div className="max-w-7xl mx-auto grid gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

        {products.map((item) => (
          <div
            key={item.id}
            onClick={() => navigate(`/product/${item.id}`)}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300 cursor-pointer overflow-hidden group"
          >
            <div className="overflow-hidden">+
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-56 object-cover group-hover:scale-110 transition duration-500"
              />
            </div>

            <div className="p-5 text-center">
              <h3 className="font-semibold text-lg text-gray-800">
                {item.name}
              </h3>

              <p className="text-green-600 font-bold mt-2 text-lg">
                {item.price}
              </p>
            </div>
          </div>
        ))}

      </div>

    </div>
  );
};

export default memo(Products);
