import './App.css'
import { Routes, Route } from "react-router-dom";

import About from './Components/About'
import Categories from './Components/Categories'
import Contact from './Components/Contact'
import Footer from './Components/Footer'
import Home from './Components/Home'
import Navbar from './Components/Navbar'
import Products from './Components/Products'
import ProductDetails from './Components/ProductDetails'

function App() {

  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Home />
              <About />
               <Categories />
              
              <Contact />
              <Footer />
            </>
          }
        />

       
        <Route path="/products/:category" element={<Products />} />

        <Route path="/product/:id" element={<ProductDetails />} />

      </Routes>
    </>
  )
}

export default App
