import { memo, useState } from 'react';
import { FaShoppingCart, FaBars } from 'react-icons/fa';

const Navbar = () => {

  const [open, setOpen] = useState(false);

  return (
    <div className='bg-gray-700 text-white font-serif'>

      <div className='max-w-7xl mx-auto px-6 py-4 flex items-center justify-between'>

      
        <div className='flex items-center gap-3'>
          <img
            src="https://static.vecteezy.com/system/resources/previews/011/514/860/large_2x/flowers-pot-and-plant-pot-illustration-design-green-tree-on-pot-logo-design-free-vector.jpg"
            alt="plant"
            className='w-14 md:w-16 rounded-full'
          />
          <h1 className='text-xl md:text-2xl'>GreenLeaf</h1>
        </div>

       
        <div className='hidden md:flex items-center gap-8 lg:gap-14 text-base lg:text-lg'>
          <a href="#home" className='hover:text-green-400 hover:underline underline-offset-8 decoration-2'>Home</a>
          <a href="#about" className='hover:text-green-400 hover:underline underline-offset-8 decoration-2'>About</a>
          <a href="#products" className='hover:text-green-400 hover:underline underline-offset-8 decoration-2'>Product</a>
          <a href="#categories" className='hover:text-green-400 hover:underline underline-offset-8 decoration-2'>Categories</a>
          <a href="#contact" className='hover:text-green-400 hover:underline underline-offset-8 decoration-2'>Contact</a>
        </div>

        
        <div className='flex items-center gap-5'>

       
          <div className="relative cursor-pointer">
            <FaShoppingCart size={24} />
            <span className="absolute -top-2 -right-2 bg-red-500 text-xs px-2 py-0.5 rounded-full">
              0
            </span>
          </div>

          <div className='md:hidden cursor-pointer' onClick={() => setOpen(!open)}>
            <FaBars size={24} />
          </div>

        </div>

      </div>

    
      {open && (
        <div className='md:hidden flex flex-col items-center gap-5 pb-6 text-lg'>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#products">Product</a>
          <a href="#categories">Categories</a>
          <a href="#contact">Contact</a>
        </div>
      )}

    </div>
  );
};

export default memo(Navbar);
