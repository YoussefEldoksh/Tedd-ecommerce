import { useState } from "react"
import product from "../assets/image.png"
// import product2 from "../assets/53a22d8151d6165b4427a389b4ced2c8.jpg"
import { motion } from "motion/react"
import { useIsMobile } from "../hooks/use-mobile"

function ProductCard() {
  const [isHovered, setIsHovered] = useState(false)
  const isMobile = useIsMobile();
  return (
    
    <div className={` mx-2 pb-2  mb-2   `} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
      <div className='  w-full flex flex-col  '>
        <div className="mb-2   ">
         
          
          {/* Second Image */}
          <a href="/product">
          
            <motion.img 
            src={product}
            alt=""
            className={` ${isMobile ? "h-[280px] " : "h-[400px]"} w-full cursor-pointer object-cover  `}
            animate={{opacity: isHovered ? 1 : 1 }  }
            transition={{ duration: 0.5 }}
          />
          </a>
          

        </div>

        <div className={` ${ isMobile ?  " " : ""} `}>
          <a href="/product">
          <p className='text-md  font-JetBrains-Mono text-left uppercase cursor-pointer '>Glossy Glam.</p>
          <p className='text-xs text-brown-500 font-JetBrains-Mono text-left font-bold cursor-pointer'>Notes. </p>
          <p className='text-xs text-brown-500 font-JetBrains-Mono text-left font-bold cursor-pointer'>108 EGP </p>
          </a>
          <button className="text-xs text-white font-JetBrains-Mono text-left font-bold bg-black px-2 uppercase ">Add to cart</button>
        </div>
    <div className={`flex  font-montserrat bg-pink/10  items-center justify-between `}>


      
    </div>
      </div>

    </div>
  )
}

export default ProductCard