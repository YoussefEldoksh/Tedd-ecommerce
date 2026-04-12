import { useState } from "react"
// import product from "../assets/image.png"
// import product2 from "../assets/53a22d8151d6165b4427a389b4ced2c8.jpg"
import { motion } from "motion/react"
import { useIsMobile } from "../hooks/use-mobile"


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


interface Props {
  product: Product
}

function ProductCard({ product }: Props) {


  const [isHovered, setIsHovered] = useState(false)
  const isMobile = useIsMobile();
  
  const AddToCart = () => {
    const existingCart = JSON.parse(localStorage.getItem("cart") || "[]") as Product[];
    const existingProduct = existingCart.find((item) => item.product_id === product.product_id);

    let updatedCart;

    if (existingProduct) {
      updatedCart = existingCart.map((item) =>
        item.product_id === product.product_id ? { ...item, quantity: (item.quantity || 1) + 1 } : item
      );
    } else {
      updatedCart = [...existingCart, { ...product, quantity: 1 }];
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("cartUpdated")); // fires once either way ✓
  };
  return (

    <div className={` mx-2 pb-2  mb-2 flex-shrink-0   `} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
      <div className='  w-full flex flex-col  '>
        <div className="mb-2">


          {/* Second Image */}
          <a href={`/product/${product.product_id}`}>

            <motion.img
              src={product.images[0]?.url}
              alt={product.name}
              className={` ${isMobile ? "h-[280px] " : "h-[400px]"} w-full cursor-pointer object-cover  `}
              animate={{ opacity: isHovered ? 1 : 1 }}
              transition={{ duration: 0.5 }}
            />
          </a>


        </div>

        <div className={` ${isMobile ? " " : ""} `}>
          <a href="/product">
            <p className='text-md  font-JetBrains-Mono text-left uppercase cursor-pointer '>{product.name}</p>
            <p className='text-sm text-brown-500 font-JetBrains-Mono text-left font-bold cursor-pointer'>Notes. </p>
            <p className='text-sm text-brown-500 font-JetBrains-Mono text-left font-bold cursor-pointer'>EGP {product.base_price} </p>
          </a>
          <button className="text-sm text-white font-JetBrains-Mono text-left font-bold bg-black px-2 py-1 uppercase cursor-pointer transition-transform duration-300 active:scale-85   " onClick={AddToCart}>Add to cart</button>
        </div>
        <div className={`flex  font-montserrat bg-pink/10  items-center justify-between `}>



        </div>
      </div>

    </div>
  )
}

export default ProductCard