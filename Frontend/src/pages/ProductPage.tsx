import { useEffect, useState } from "react";
import NavBar from "../components/NavBar"
import { Star } from 'lucide-react';
// import productimage from '../assets/glossier-bdc-black-cherry-carousel-01.avif'
import productimage2 from '../assets/25d8dfe133c0caf189adaf6ad219512d.jpg'
import productimage3 from '../assets/e8b953fd9dd91fe7bb8cb3cdb57b9454.jpg'
import productimage5 from '../assets/f9019d9c10e8cee8b15e784a1efd0411.jpg'
import Carousel from "../components/Carousel";
import { useIsMobile } from "../hooks/use-mobile";
import Footer from "../components/Footer";
import ProductsSection from "../components/ProductsSection";
import { useParams } from 'react-router-dom';
import axios from "axios";




function ProductPage() {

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
    const { productId } = useParams();


    const [product, setProduct] = useState<Product | null>(null);
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {

        const fetchProduct = async () => {
            try {
                const response = await axios.get(`http://localhost:3000/products/${productId}`);
                const data = response.data;
                console.log(data);
                setProduct(data);

            } catch (error) {
                console.error('Error fetching products:', error);
            }
        };
        fetchProduct();
    }, [productId]);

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
    const [hoveredColor, setHoveredColor] = useState<{ name: string, hex: string, feeling: string } | null>(null)


    const AddToCart = () => {
        const existingCart = JSON.parse(localStorage.getItem("cart") || "[]") as Product[];
        const updatedCart = [...existingCart, product];
        localStorage.setItem("cart", JSON.stringify(updatedCart));
    }



    // const colors = [
    //     { name: 'dark-red', hex: '#8B3A3A', feeling: 'Deep and mysterious' },
    //     { name: 'brown', hex: '#5C4033', feeling: 'Warm and earthy' },
    //     { name: 'cream', hex: '#F5E6D3', feeling: 'Soft and natural' },
    //     { name: 'bright-red', hex: '#E31C23', feeling: 'Bold and confident' },
    //     { name: 'lime-green', hex: '#B4D644', feeling: 'Fresh and energetic' },
    //     { name: 'light-pink', hex: '#F5D5E0', feeling: 'Sweet and delicate' },
    //     { name: 'coral', hex: '#E8956F', feeling: 'Warm and summery' },
    //     { name: 'mauve', hex: '#D4A5D4', feeling: 'Romantic and elegant' },
    //     { name: 'mint', hex: '#B8E6E0', feeling: 'Cool and refreshing' },
    //     { name: 'peach', hex: '#F5C89A', feeling: 'Soft and glowing' },
    // ];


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




    if (!product) {

        return (
            <>
                <div className="text-8xl">Product not found</div>
                <div className="text-8xl">{productId}</div>
            </>

        )

    }

    return (
        <>
            <NavBar isOtherPage={true}></NavBar>
            {!isMobile &&


                <>



                    <div className="grid grid-cols-3 h-screen mt-5">
                        <div className="flex flex-col px-5">
                            <div className=" pt-5">
                                <p className="text-3xl font-Cabinet font-md ">{product.name}</p>
                            </div>
                            <div className=" pt-2 flex gap-5  items-center">
                                <p className="text-sm font-generalSans font-bold  ">{product.category}</p>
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
                                <div className=" mt-1 flex flex-wrap">
                                    <>
                                        {
                                            product.shades.map((color, index) => (
                                                <div key={index} className={` w-12 h-12  hover:border hover:border-dashed `} style={{ backgroundColor: color.hex_color }}
                                                    onMouseEnter={() => setHoveredColor({ name: color.name, hex: color.hex_color, feeling: color.description })}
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
                                <button onClick={AddToCart} className="bg-zinc-200  font-generalSans uppercae px-5 py-2 text-sm  text-brown-200 border-b border-r font-bold cursor-pointer">Add to cart - EGP {product.base_price}</button>
                            </div>

                            <div className="mt-5">
                                <p className="font-generalSans font-extrabold text-sm">Instant nourishment with addictive taste.</p>
                            </div>
                            <div className="mt-2">
                                <p className="font-generalSans font-semibold text-sm">{product.description}</p>
                            </div>
                            <div className="mt-1">
                                <p className="font-generalSans font-bold text-sm text-zinc-500">15 ml / 0.5 fl oz</p>
                            </div>
                            <div className="mt-2">
                                <p className="font-generalSans font-bold text-sm text-zinc-500">Ingredients: {product.ingredients}</p>
                            </div>

                            
                        </div>




                        <div className="h-[600px] ">
                            <img src={product?.images[0]?.url} alt="" className="h-full  " />
                        </div>


                        <div className="pr-5">
                            <Carousel >
                                {
                                    slides.map((slide) => (
                                        <img src={slide} alt="" className=" object-cover    " />
                                    ))
                                }
                            </Carousel>

                        </div>


                    </div>

                    <div>

                        <div className="w-full px-8 my-2">
                            <div className="h-[1px]  bg-black ">
                            </div>

                        </div>
                        <div className="">
                            <div className="px-7 text-xl">
                                <p className=" uppercase font-generalSans font-bold"> Add On</p>
                            </div>
                            <ProductsSection isGrid={false} products={products} ></ProductsSection>
                        </div>
                    </div>
                </>

            }


            {isMobile &&
                <div className="  ">

                    <div className="h-[600px] mt-4 ">
                        <img src={product?.images[0]?.url} alt="" className="h-full " />
                    </div>
                    <div className="flex flex-col px-5">
                        <div className=" pt-5">
                            <p className="text-4xl font-Cabinet  ">{product?.name}</p>
                        </div>
                        <div className=" pt-2 flex gap-5  items-center">
                            <p className="text-sm font-generalSans font-bold  ">Nourishing lip balm</p>
                            <div className="flex gap-1 items-center">
                                <Star size={15} fill="black"></Star>
                                <Star size={15} fill="black"></Star>
                                <Star size={15} fill="black"></Star>
                                <Star size={15} fill="black"></Star>
                                <Star size={15} fill="black"></Star>
                            </div>
                            <span className="font-generalSans font-bold">( 528 )</span>
                        </div>

                        <div className="bg-black w-28 p-1 text-center bg-zinc-200  mt-1">
                            <p className="font-generalSans  font-black text-[13px] ">Best-seller</p>
                        </div>

                        <div className="mt-15 flex flex-wrap">

                            <>
                                {
                                    product.shades.map((color, index) => (
                                        <div key={index} className={` w-12 h-12 active:border active:border-dashed active:border-2 `} style={{ backgroundColor: color.hex_color }}
                                            onMouseEnter={() => setHoveredColor({ name: color.name, hex: color.hex_color, feeling: color.description })}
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

                        <div className="mt-1 w-full">
                            <button onClick={AddToCart} className="bg-zinc-200 w-full font-generalSans uppercae px-5 py-3 text-sm  text-brown-200 border-b border-r font-bold flex justify-between">
                                <p className="">Add to cart</p>
                                <p className="">{product?.base_price} LE</p>
                            </button>
                        </div>

                        <div className="mt-5">
                            <p className="font-generalSans font-bold text-sm">Instant nourishment with addictive taste.</p>
                        </div>
                        <div className="mt-2">
                            <p className="font-generalSans font-bold text-sm">Our cult-favorite, do-everything lip balm. Swipe on for hydration you can feel and taste with a formula rich in antioxidants and natural emollients to nourish dryness.</p>
                        </div>
                        <div className="mt-1">
                            <p className="font-generalSans font-bold text-sm text-zinc-500">15 ml / 0.5 fl oz</p>
                        </div>
                    </div>


                    <div className=" px-5 mt-5 mx-5 ">
                        <Carousel >
                            {
                                slides.map((slide) => (
                                    <img src={slide} alt="" className=" object-cover  rounded-md  " />
                                ))
                            }
                        </Carousel>

                    </div>
                    <div className="w-full px-8 my-2">
                        <div className="w-  h-[1px]  bg-black ">
                        </div>

                    </div>
                    <div className="">
                        <div className="px-8">
                            <p className=" uppercase font-generalSans font-bold"> Add On</p>
                        </div>
                        <ProductsSection isGrid={false} products={products} ></ProductsSection>
                    </div>
                </div>


            }

            <Footer></Footer>
        </>
    )
}

export default ProductPage