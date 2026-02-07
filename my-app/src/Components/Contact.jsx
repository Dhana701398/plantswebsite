import { memo } from "react";
import { Mail, Phone, MapPin, User, MessageSquare } from "lucide-react";

const Contact = () => {
  return (
    <section className="bg-gray-50 pt-24 pb-20 px-6">

     
      <h2 className="text-3xl md:text-4xl text-center font-semibold text-gray-800 mb-14">
        Contact Us
      </h2>

      <div className="flex items-center justify-center">

        
        <div className="w-full max-w-6xl bg-white shadow-2xl rounded-3xl overflow-hidden grid md:grid-cols-2">

         
          <div className="bg-gradient-to-br from-emerald-600 to-green-600 text-white p-10 flex flex-col justify-center">

            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center md:text-left">
              Let’s Connect
            </h2>

            <p className="mb-10 text-white/90 text-base md:text-lg leading-relaxed text-center md:text-left">
              Have questions about our plants or services?  
              We’d love to hear from you.
            </p>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <div className="bg-white/20 p-3 rounded-xl">
                  <MapPin size={20} />
                </div>
                <span>Hyderabad, India</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-white/20 p-3 rounded-xl">
                  <Phone size={20} />
                </div>
                <span>+91 6303060853</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-white/20 p-3 rounded-xl">
                  <Mail size={20} />
                </div>
                <span>support@greenleaf.com</span>
              </div>

            </div>
          </div>

       
          <div className="p-10">

            <h3 className="text-2xl md:text-3xl font-semibold mb-8 text-center">
              Send a Message
            </h3>

            <form className="space-y-6">

             
              <div className="relative">
                <User className="absolute left-4 top-4 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

            
              <div className="relative">
                <Mail className="absolute left-4 top-4 text-gray-400" size={18} />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div className="relative">
                <MessageSquare className="absolute left-4 top-4 text-gray-400" size={18} />
                <textarea
                  rows="4"
                  placeholder="Your Message"
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-xl font-semibold text-lg hover:opacity-90 transition shadow-lg"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
};

export default memo(Contact);
