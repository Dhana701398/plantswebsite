import { memo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import data from "../data";

const ProductDetails = () => {

  const { id } = useParams();
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);

  const allProducts = [
    ...data.indoor,
    ...data.outdoor,
    ...data.succulents,
    ...data.floweringPlants,
    ...data.herbalPlants
  ];

  const product = allProducts.find(
    (item) => item.id === Number(id)
  );

  if (!product)
    return <h2 className="text-center mt-20 text-2xl">Product Not Found</h2>;

  const price = Number(product.price.replace("₹", ""));
  const total = price * qty;

  return (
    <div className="bg-gray-50 py-16 px-4">

      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-8 md:p-12">

        <button
          onClick={() => navigate(-1)}
          className="mb-8 text-sm bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition"
        >
          ← Back to Products
        </button>

        <div className="grid md:grid-cols-2 gap-12 items-center">

       
          <div className="flex justify-center">
            <img
              src={product.image}
              alt={product.name}
              className="w-full max-w-md h-[350px] md:h-[450px] object-cover rounded-xl shadow-md"
            />
          </div>

         
          <div>

            <h1 className="text-3xl font-bold text-gray-800 mb-3 font-serif">
              {product.name}
            </h1>

            <p className="text-3xl font-bold text-green-600 mb-6">
              ₹{price}
            </p>

            <p className="text-gray-600 mb-6 leading-relaxed">
              {product.description}
            </p>

            <div className="space-y-2 text-sm text-gray-700 border-t pt-4">
              <p><span className="font-medium">Water:</span> {product.water}</p>
              <p><span className="font-medium">Height:</span> {product.height}</p>
              <p><span className="font-medium">Stock:</span> {product.stock}</p>
              <p><span className="font-medium">Delivery:</span> {product.delivery}</p>
            </div>

            <div className="mt-6 border-t pt-6">

              <div className="flex items-center justify-between mb-4">
                <span className="font-medium text-gray-700">
                  Quantity
                </span>

                <div className="flex items-center border rounded-lg overflow-hidden">
                  <button
                    onClick={() => qty > 1 && setQty(qty - 1)}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200"
                  >
                    -
                  </button>

                  <span className="px-6 font-semibold">
                    {qty}
                  </span>

                  <button
                    onClick={() => setQty(qty + 1)}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200"
                  >
                    +
                  </button>
                </div>
              </div>

              <p className="text-lg font-semibold mb-6">
                Total: ₹{total}
              </p>

          
              <div className="flex flex-col sm:flex-row gap-4">

                <button className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-medium transition">
                  Add to Cart
                </button>

                <button className="flex-1 bg-black hover:bg-gray-800 text-white py-3 rounded-lg font-medium transition">
                  Buy Now
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default memo(ProductDetails);
