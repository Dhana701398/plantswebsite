import { memo } from "react";
import { Facebook, Instagram, Twitter, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-slate-900 via-emerald-900 to-black text-white pt-16 pb-8 px-6">

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">

        <div>
          <h2 className="text-2xl font-bold mb-4">
            GreenLeaf
          </h2>
          <p className="text-white/70 leading-relaxed text-sm">
            Bringing nature closer to your home.  
            Beautiful plants for healthy living and peaceful spaces.
          </p>
        </div>

        
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-white/70 text-sm">
            <li className="hover:text-emerald-400 transition cursor-pointer">Home</li>
            <li className="hover:text-emerald-400 transition cursor-pointer">About</li>
            <li className="hover:text-emerald-400 transition cursor-pointer">Products</li>
            <li className="hover:text-emerald-400 transition cursor-pointer">Contact</li>
          </ul>
        </div>

    
        <div>
          <h3 className="text-xl font-semibold mb-4">Follow Us</h3>

          <div className="flex gap-4">

            <div className="bg-white/10 p-3 rounded-lg hover:bg-emerald-500 transition cursor-pointer">
              <Facebook size={18} />
            </div>

            <div className="bg-white/10 p-3 rounded-lg hover:bg-emerald-500 transition cursor-pointer">
              <Instagram size={18} />
            </div>

            <div className="bg-white/10 p-3 rounded-lg hover:bg-emerald-500 transition cursor-pointer">
              <Twitter size={18} />
            </div>

            <div className="bg-white/10 p-3 rounded-lg hover:bg-emerald-500 transition cursor-pointer">
              <Mail size={18} />
            </div>

          </div>
        </div>

      </div>

   
      <div className="border-t border-white/20 mt-12 pt-6 text-center text-white/60 text-sm">
        © 2026 GreenLeaf. All rights reserved.
      </div>

    </footer>
  );
};

export default memo(Footer);
