import HeroSection from "../components/HeroSection";
import NavBar from "../components/NavBar";
import { motion } from "motion/react"
import { useIsMobile } from "../hooks/use-mobile"
import ProductsSection from "../components/ProductsSection";
import Footer from "../components/Footer";

import midsectionimage1 from "../assets/347090b6183114cd4c940c2865161bf3.jpg"
import midsectionimage2 from "../assets/c39c812dbbf388475bce0f74e48b916b.jpg"
import { useState, useEffect } from "react";
import axios from "axios";

function Index() {

  const isMobile = useIsMobile();
  const [products, setProducts] = useState<Product[]>([]);
  // const [loading, setLoading] = useState(true);


interface Image {
  product_id: number;
  shade_id: number
  url: string;
  alt_text: string;
  is_primary: boolean;
}

interface shade {
  name: string;
  description: string;
  hex_color: string;
}

interface Product {
  product_id: number,
  category_id: number,
  category: string,
  images: Image[],
  shades: shade[],
  name: string,
  base_price: number,
  description: string,
  slug: string,
  ingredients: string,
  how_to_use: string,
  quantity?: number
}


  useEffect(() => {

    const fetchProducts = async () => {
      try {
        const response = await axios.get('http://localhost:3000/products');
        const data = response.data;
        console.log(data);
        setProducts(data);

      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        // setLoading(false);  // runs whether success or error
      }
    };
    fetchProducts();
  }, []);



  return (
    <>
      <NavBar isOtherPage={false}></NavBar>
      <HeroSection></HeroSection>

      {
        !isMobile &&
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.3, // delay between each line
              },
            },
          }}

          className={`h-full w-full  flex flex-col ${isMobile ? 'text-3xl py-25' : ' px-25 py-35 '}  justify-center text-gray-600   text-black bg-pink-50 mb-5 `}>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className={`text-center ${isMobile ? ' text-left' : 'text-5xl px-25 '}    text-balance font-adobe-garamond-pro `}>
            Buttery, balmy, melting lip colour with an infusion   </motion.p>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className={`text-center ${isMobile ? ' text-left' : 'text-5xl px-25 '}    text-balance font-adobe-garamond-pro `}>of sheer colour, glass-like shine and deep lip-care benefits </motion.p>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className={`text-center ${isMobile ? ' text-left' : 'text-5xl px-25 '}    text-balance font-adobe-garamond-pro `}> that delivers high-impact gloss and dimension.  </motion.p>
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className={`text-center ${isMobile ? ' text-left' : 'text-5xl px-25 '}    text-balance font-adobe-garamond-pro `}> deeply nourishing and hydrating the lips for all-day comfort, softness, and lasting health.  </motion.p>


          </motion.div>

      }
      {
        isMobile &&
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.3, // delay between each line
              },
            },
          }}

          className={`h-full w-full  flex flex-col ${isMobile ? 'text-3xl py-25 px-7 ' : ' px-25 py-35 '}  justify-center text-gray-600 text-center   text-black`}>
       


          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className={`text-center ${isMobile ? '' : 'text-5xl px-25 '}     font-adobe-garamond-pro `}>
            Buttery, glass-like lip colour     </motion.p>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className={`text-center ${isMobile ? '' : 'text-5xl px-25 '}    text-balance font-adobe-garamond-pro `}> that melts into your lips </motion.p>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className={`text-center ${isMobile ? '' : 'text-5xl px-25 '}    text-balance font-adobe-garamond-pro `}> delivering sheer colour, </motion.p>
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className={`text-center ${isMobile ? '  ' : 'text-5xl px-25 '}    text-balance font-adobe-garamond-pro `}> high-impact shine, and  </motion.p>



          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className={`text-center ${isMobile ? '  ' : 'text-5xl px-25 '}    text-balance font-adobe-garamond-pro `}> all-day nourishment in one. </motion.p>



        </motion.div>
      }

      <div className={`${isMobile ? " px-5" : "flex px-10"} justify-between font-adobe-garamond-pro  `}>
        <p className="font-adobe-garamond-pro text-2xl ">Our Bestsellers</p>
        <a href="/products">
          <p className=" underline text-md font-generalSans  decoration-2 underline-offset-4  ">Browse Our Products</p>
        </a>
      </div>

      {
        products.length === 0 ?

          (
            <div className="flex items-center justify-center h-64">
              <p className="text-gray-500 text-lg">Loading products...</p>
            </div>
          )

          :

          (

            <ProductsSection isGrid={false} products={products}></ProductsSection>

          )
      }


      <div className="flex flex-wrap gap-5 w-full justify-center p-5">

        <div className="w-full md:w-[calc(50%-10px)]">
          <p className="font-generalSans font-bold mb-2">SHOP YOU</p>
          <div className="relative">
            <img src={midsectionimage1} alt="" className="w-full" />
            <div className="absolute inset-0 flex items-center justify-center">
              <a href="/products">

              <button className="bg-white px-6 py-2 font-generalSans font-bold text-sm cursor-pointer">
                Shop now
              </button>
              </a>
            </div>
          </div>
        </div>

        <div className="w-full md:w-[calc(50%-10px)]">
          <p className="font-generalSans font-bold mb-2">EXPLORE MORE</p>
          <div className="relative">
            <img src={midsectionimage2} alt="" className="w-full" />
            <div className="absolute inset-0 flex items-center justify-center">
               <a href="/products">
                <button className="bg-white px-6 py-2 font-generalSans font-bold text-sm cursor-pointer">
                  Explore
                </button>
               
               </a>
            </div>
          </div>
        </div>

      </div>
      <Footer></Footer>
    </>
  );
}

export default Index;
