import { memo } from 'react';
import new10 from "../assets/images/new10.jpg";
import new8 from "../assets/images/new8.jpg";
import { FaLeaf, FaTruck, FaHeart } from "react-icons/fa";

const About = () => {

  return (
    <div>

      <h2 className='bg-gray-800 p-3 text-3xl md:text-4xl text-white text-center font-semibold font-serif mt-6'>
        About
      </h2>

      {/* Hero Section */}
      <div className="relative h-[400px] md:h-[600px] mt-2">

        <img src={new10} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center px-4 space-y-4">
          <h1 className="text-3xl md:text-5xl font-serif">
            Bringing Nature Closer To You
          </h1>
          <p className="text-lg md:text-2xl tracking-wider">
            Premium quality indoor plants delivered fresh to your doorstep.
          </p>
        </div>
      </div>


      {/* Section 1 */}
      <div className="px-6 md:px-16 pb-20">
        <div className="flex flex-col md:flex-row items-center gap-12 mt-16">

          {/* Image */}
          <div className="w-full md:w-1/2 relative">

            <img
              src={new8}
              alt="plants"
              className="w-full h-[350px] md:h-[420px] object-cover rounded-2xl shadow-lg"
            />

            <div className='absolute inset-0 bg-black/30 rounded-2xl'></div>

            <div className="absolute bottom-6 right-6 bg-white w-40 text-center py-4 rounded-2xl shadow-xl">
              <h3 className="text-2xl font-bold text-green-600">10K+</h3>
              <p className="text-gray-600 text-sm">
                Plants Delivered
              </p>
            </div>

          </div>

          {/* Content */}
          <div className="w-full md:w-1/2 font-serif">

            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Why Choose <span className="text-green-600">Us?</span>
            </h2>

            <p className="text-gray-600 mb-8 text-base md:text-lg">
              Our plants are handpicked, carefully nurtured and safely delivered
              to ensure freshness and quality every time.
            </p>

            <div className="space-y-6">

              <div className="flex gap-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <FaLeaf className="text-green-600 text-xl" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Premium Quality</h4>
                  <p className="text-gray-600 text-sm">
                    Carefully nurtured plants for long-lasting freshness.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <FaTruck className="text-green-600 text-xl" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Safe Delivery</h4>
                  <p className="text-gray-600 text-sm">
                    Secure packaging to protect every plant.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <FaHeart className="text-green-600 text-xl" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Customer First</h4>
                  <p className="text-gray-600 text-sm">
                    We prioritize plant care and customer happiness.
                  </p>
                </div>
              </div>

            </div>

            <button className="mt-10 bg-green-600 text-white px-6 py-3 rounded-2xl hover:bg-green-700 text-lg">
              Discover More
            </button>

          </div>
        </div>
      </div>


      {/* Why Customers Love Us */}
      <div className="bg-white py-16 px-6 md:px-16">

        <h2 className="text-2xl md:text-3xl font-bold text-center mb-12 font-serif">
          Why Customers Love Us
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="bg-[#f6f9f7] p-8 rounded-2xl shadow-md text-center">
            <FaLeaf className="text-green-600 text-3xl mx-auto mb-4" />
            <h4 className="font-semibold text-lg mb-2">
              Fresh & Healthy Plants
            </h4>
            <p className="text-gray-600 text-sm">
              Carefully grown and quality checked before delivery.
            </p>
          </div>

          <div className="bg-[#f6f9f7] p-8 rounded-2xl shadow-md text-center">
            <FaTruck className="text-green-600 text-3xl mx-auto mb-4" />
            <h4 className="font-semibold text-lg mb-2">
              Fast Delivery
            </h4>
            <p className="text-gray-600 text-sm">
              Safe and secure doorstep delivery.
            </p>
          </div>

          <div className="bg-[#f6f9f7] p-8 rounded-2xl shadow-md text-center">
            <FaHeart className="text-green-600 text-3xl mx-auto mb-4" />
            <h4 className="font-semibold text-lg mb-2">
              100% Satisfaction
            </h4>
            <p className="text-gray-600 text-sm">
              Customer happiness is our top priority.
            </p>
          </div>

        </div>
      </div>


      {/* CTA */}
      <div className="py-20 px-6 font-serif bg-[#2ecc71] text-center">

        <h2 className="text-3xl md:text-5xl text-white mb-6">
          Create a Calm Green Space
        </h2>

        <p className="text-white text-base md:text-lg tracking-wide">
          Healthy, thoughtfully nurtured plants designed to bring
          balance and natural beauty into your home.
        </p>

        <div className="mt-10">
          <button className="bg-gray-700 text-white px-6 py-3 rounded-2xl text-lg hover:bg-black">
            View Products
          </button>
        </div>

      </div>

    </div>
  );
};

export default memo(About);
