import { useState } from "react";
import NavBar from "../components/NavBar"
import { Star } from 'lucide-react';
import productimage from '../assets/glossier-bdc-black-cherry-carousel-01.avif'
import productimage2 from '../assets/25d8dfe133c0caf189adaf6ad219512d.jpg'
import productimage3 from '../assets/e8b953fd9dd91fe7bb8cb3cdb57b9454.jpg'
import productimage4 from '../assets/53a22d8151d6165b4427a389b4ced2c8.jpg'
import productimage5 from '../assets/f9019d9c10e8cee8b15e784a1efd0411.jpg'
import Carousel from "../components/Carousel";
import { useIsMobile } from "../hooks/use-mobile";


function ProductPage() {

    
    const isMobile = useIsMobile();
    const [hoveredColor, setHoveredColor] = useState<{name: string, hex: string , feeling:string} | null>(null)

    const colors = [
        { name: 'dark-red', hex: '#8B3A3A', feeling: 'Deep and mysterious' },
        { name: 'brown', hex: '#5C4033', feeling: 'Warm and earthy' },
        { name: 'cream', hex: '#F5E6D3', feeling: 'Soft and natural' },
        { name: 'bright-red', hex: '#E31C23', feeling: 'Bold and confident' },
        { name: 'lime-green', hex: '#B4D644', feeling: 'Fresh and energetic' },
        { name: 'light-pink', hex: '#F5D5E0', feeling: 'Sweet and delicate' },
        { name: 'coral', hex: '#E8956F', feeling: 'Warm and summery' },
        { name: 'mauve', hex: '#D4A5D4', feeling: 'Romantic and elegant' },
        { name: 'mint', hex: '#B8E6E0', feeling: 'Cool and refreshing' },
        { name: 'peach', hex: '#F5C89A', feeling: 'Soft and glowing' },
    ];

    const slides = [
            // productimage,
            productimage2,
            productimage3,
            productimage5,
            productimage2,
            productimage3,
            productimage5,
            productimage2,
            productimage3,
            productimage5,
            productimage2,
            productimage3,
            productimage5,
            productimage2,
            productimage3,
            productimage5,

    ]

    return (
        <>
            <NavBar isOtherPage={true}></NavBar>
        {!isMobile &&
                        <div className="grid grid-cols-3 h-screen mt-25">
                <div className="flex flex-col px-5">
                    <div className=" pt-5">
                        <p className="text-4xl font-JetBrains-Mono  ">Lip Balm</p>
                    </div>
                    <div className=" pt-2 flex gap-5  items-center">
                        <p className="text-sm font-generalSans font-bold  ">Nourishing lip balm</p>
                        <div className="flex gap-1 items-center">
                            <Star size={15} fill="true"></Star>
                            <Star size={15} fill="true"></Star>
                            <Star size={15} fill="true"></Star>
                            <Star size={15} fill="true"></Star>
                            <Star size={15} fill="true"></Star>
                        </div>
                        <span className="font-generalSans font-bold">( 528 )</span>
                    </div>

                    <div className="bg-black w-28 p-1 text-center bg-zinc-200  mt-1">
                        <p className="font-generalSans font-bold text-[13px] ">Best-seller</p>
                    </div>

                    <div className="mt-10">

                    <p className="font-generalSans font-bold">Available in :</p>
                    <div className=" mt-1 flex">
                        <>
                            {
                                colors.map((color, index) => (
                                    <div key={index} className={` w-9 h-9 border `} style={{ backgroundColor: color.hex }}
                                        onMouseEnter={() => setHoveredColor({...color})}
                                        onMouseLeave={() => setHoveredColor(null)} ></div>
                                ))


                            }


                        </>



                    </div>
                    </div>
                    
                        <div className={`h-12`}>
                        {hoveredColor &&

                            <p className="font-generalSans font-bold">
                                {hoveredColor.name}: {hoveredColor.feeling}

                            </p>}
                        </div>

                    

                    <div className="mt-2 ">
                        <button className="bg-zinc-200  font-generalSans uppercae px-5 py-2 text-sm  text-brown-200 border-b border-r font-bold">Add to cart - 108 LE</button>
                    </div>

                    <div className="mt-5">
                        <p className="font-generalSans font-extrabold text-sm">Instant nourishment with addictive taste.</p>
                    </div>
                    <div className="mt-2">
                        <p className="font-generalSans font-semibold text-sm">Our cult-favorite, do-everything lip balm. Swipe on for hydration you can feel and taste with a formula rich in antioxidants and natural emollients to nourish dryness.</p>
                    </div>
                    <div className="mt-1">
                        <p className="font-generalSans font-bold text-sm text-zinc-500">15 ml / 0.5 fl oz</p>
                    </div>
                </div>

            


                <div className="h-[600px] ">
                    <img src={productimage} alt="" className="h-full "/>
                </div>

                
                <div className="pr-5">
                    <Carousel >
                        {
                            slides.map((slide)=>(
                                <img src={slide} alt=""  className=" object-cover    "/>
                            ))
                        }
                    </Carousel>

                </div>

            </div>
        }


        { isMobile &&
            <div className=" h-screen mt-25">

                <div className="h-[600px] mt-40 ">
                    <img src={productimage} alt="" className="h-full "/>
                </div>
                <div className="flex flex-col px-5">
                    <div className=" pt-5">
                        <p className="text-4xl font-JetBrains-Mono  ">Lip Balm</p>
                    </div>
                    <div className=" pt-2 flex gap-5  items-center">
                        <p className="text-sm font-generalSans font-bold  ">Nourishing lip balm</p>
                        <div className="flex gap-1 items-center">
                            <Star size={15} fill="true"></Star>
                            <Star size={15} fill="true"></Star>
                            <Star size={15} fill="true"></Star>
                            <Star size={15} fill="true"></Star>
                            <Star size={15} fill="true"></Star>
                        </div>
                        <span className="font-generalSans font-bold">( 528 )</span>
                    </div>

                    <div className="bg-black w-28 p-1 text-center bg-zinc-200  mt-1">
                        <p className="font-generalSans  font-black text-[13px] ">Best-seller</p>
                    </div>

                    <div className="mt-15 flex">

                        <>
                            {
                                colors.map((color, index) => (
                                    <div key={index} className={` w-9 h-9 border `} style={{ backgroundColor: color.hex }}
                                        onMouseEnter={() => setHoveredColor({...color})}
                                        onMouseLeave={() => setHoveredColor(null)} ></div>
                                ))


                            }


                        </>



                    </div>
                        <div className={`h-12`}>
                        {hoveredColor &&

                            <p className="font-generalSans font-bold">
                                {hoveredColor.name}: {hoveredColor.feeling}

                            </p>}
                        </div>

                    <div className="mt-1 ">
                        <button className="bg-zinc-200 font-generalSans uppercae px-5 py-2 text-sm  text-brown-200 border-b border-r font-bold">Add to cart - 108 LE</button>
                    </div>

                    <div className="mt-5">
                        <p className="font-generalSans font-extrabold text-sm">Instant nourishment with addictive taste.</p>
                    </div>
                    <div className="mt-2">
                        <p className="font-generalSans font-semibold text-sm">Our cult-favorite, do-everything lip balm. Swipe on for hydration you can feel and taste with a formula rich in antioxidants and natural emollients to nourish dryness.</p>
                    </div>
                    <div className="mt-1">
                        <p className="font-generalSans font-bold text-sm text-zinc-500">15 ml / 0.5 fl oz</p>
                    </div>
                </div>

                
                <div className=" px-5 mt-5 mx-5 ">
                    <Carousel >
                        {
                            slides.map((slide)=>(
                                <img src={slide} alt=""  className=" object-cover  rounded-md  "/>
                            ))
                        }
                    </Carousel>

                </div>

            </div>
        }
        </>
    )
}

export default ProductPage