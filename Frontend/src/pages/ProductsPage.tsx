import NavBar from "../components/NavBar";
import video from "../assets/688220_Vj Music Generative Cgi_By_Hayk_Zakoyan_Artlist_HD.mp4";
import {useIsMobile} from "../hooks/use-mobile"
import mobileVideo from "../assets/6554847_Day In The Life Lipstick Fooling Around Photo Booth_By_SeventyFour_Artlist_Vertical_HD.mp4"
import ProductsSection from "../components/ProductsSection";
import Footer from "../components/Footer";
import axios from "axios";
import { useState, useEffect } from "react";

function ProductsPage() {


 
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

    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {

        const fetchProducts = async () => {
            try {
                const response = await axios.get('http://localhost:3000/products');
                const data = response.data;
                console.log(data);
                setProducts(data);
            } catch (error) {
                console.error('Error fetching products:', error);
            }
        };
        fetchProducts();
    }, []);

    
const isMobile = useIsMobile();
  return (
    <>
      <NavBar isOtherPage={false} ></NavBar>
      <div className="relative h-[500px] flex items-center justify-center overflow-hidden mx-4 pb-10">
        <video
        //   src="/HeroSectionVideo.mp4"
          src={ isMobile ? mobileVideo : video}
          autoPlay
          muted
          loop
          playsInline
          webkit-playsinline="true"
          preload="auto"
          className={`${isMobile ? 'w-full h-full' : 'w-full h-full '}  object-cover  `}
        />
      </div>

      <div className="flex justify-between px-7 pb-5 font-Cabinet font-bold text-3xl">
        <p className="uppercase ">Tedd essentials</p>
        <p className="uppercase"></p>
      </div>

      {/* <div>
          <p className={`uppercase ${isMobile ? "w-full" : "w-1/2" } px-5 text-2xl  font-thin italic mt-[40px] font-adobe-garamond-pro`}>
                Nurture your hair with nature's finest, crafted with pure ingredients, our natural hair care products are free from harsh chemicals, ensuring a gentle yet effective routine.
          </p>
      </div> */}

      <ProductsSection isGrid={true} products={products}></ProductsSection>
      <Footer></Footer>
    </>
  );
}

export default ProductsPage;
