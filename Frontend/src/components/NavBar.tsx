import { useState, useEffect } from "react";
// import { ChevronDown } from 'lucide-react';
import { motion } from "motion/react";

// import mockLogo from "../assets/logo-1761586356.jpg";
import TopBar from "./TopBar";
import { useIsMobile } from "../hooks/use-mobile";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
} from "@/components/ui/drawer"
import RecommendedProducts from "./RecommendedProducts";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  // NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  // navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"

// import { ShoppingCart } from 'lucide-react';


// const ListItem = ({ href, title, children }: { href: string; title: string; children: React.ReactNode }) => (
//   <li>
//     <NavigationMenuLink asChild>
//       <a href={href} className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
//         <div className="text-sm font-medium leading-none">{title}</div>
//         <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">{children}</p>
//       </a>
//     </NavigationMenuLink>
//   </li>
// )

interface Props {
  isOtherPage: boolean
}

function NavBar({ isOtherPage }: Props) {
  const [isScrolled, setIsScrolled] = useState(false);
  // const [isCartEmpty, setIsCartEmpty] = useState(false);
  const isMobile = useIsMobile();

  const [cartClicked, setCartClicked] = useState(false);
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



  
  const [cartProducts, setCartProducts] = useState<Product[]>(() => {
    return JSON.parse(localStorage.getItem("cart") || "[]") as Product[];
  });

  const displayDrawer = () => {
    setCartProducts(JSON.parse(localStorage.getItem("cart") || "[]"));
    setCartClicked(true)
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

  useEffect(() => {
    const syncCart = () => {
      setCartProducts(JSON.parse(localStorage.getItem("cart") || "[]"));
    };

    window.addEventListener("cartUpdated", syncCart);
    return () => window.removeEventListener("cartUpdated", syncCart);
  }, []);
  const navLinksLeft = [
    { label: "Products", link: "/products" },
    { label: "Account", link: "/products" },
    { label: "About", link: "/products" },
  ];
  const navLinksRight = [
    { label: "Contact", link: "/contact-us" },
    { label: "FAQ", link: "/FQA" },
  ];

  // const options = [
  //   "Shop All",
  //   "Lip Balm",
  //   "Lip Gloss"
  // ]



  return (
    <>
      {!isMobile && (
        <div className={` ${isOtherPage ? "" : "fixed top-0 right-0 left-0 z-50 "} `}>
          <TopBar />
          <motion.nav

            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.7,
              scale: { type: "spring", visualDuration: 1, bounce: 0 },
            }}
            className={` flex    items-center justify-between px-20 py-1 transition-colors duration-300  
      ${isScrolled || isOtherPage ? "bg-pink-100  text-pink-300" : "  text-pink-300 "}
    `}
          >
            <div className="flex gap-10 ">
              {navLinksLeft.map((link) => (
                <a href={link.link}>
                  <p className="uppercase font-bold font-Cabinet hover:text-pink-300 transition-all duration-300">
                    {link.label}
                  </p>
                </a>
              ))}
            </div>

            <div className="w-[200px]  flex  mr-5   ">
              <a href="/">

                <p className="text-5xl font-bold font-panchang ">TEDD </p>

                {/* <img
                  src={mockLogo}
                  alt=""

                  className={` 
 ${isScrolled ? "" : "brightness-0 invert"}`} 
                />
 */}
              </a>
            </div>

            <div className="flex gap-10 ">
              {navLinksRight.map((link) => (
                <a href={link.link}>
                  <p className="uppercase font-bold font-Cabinet hover:text-pink-300 transition-all duration-300  ">
                    {link.label}
                  </p>
                </a>
              ))}

              <p className="uppercase font-bold font-Cabinet hover:text-pink-300 transition-all duration-300 cursor-pointer" onClick={displayDrawer}>
                {`Cart (${JSON.parse(localStorage.getItem("cart") || "[]").length === 0 ? 0 : JSON.parse(localStorage.getItem("cart") || "[]").length}) `}

              </p>
            </div>
          </motion.nav>
        </div>


      )}

      <Drawer direction="top" open={!isMobile && cartClicked} onOpenChange={setCartClicked}>
        <DrawerContent className=" ">
          <DrawerHeader>
            <div className=" w-full mb-7    ">

              <div className="flex font-Cabinet  justify-between px-10 ">
                <div className="flex gap-30">

                  <p className="font-Cabinet font-bold">Your Cart ( {JSON.parse(localStorage.getItem("cart") || "[]").length === 0 ? 0 : JSON.parse(localStorage.getItem("cart") || "[]").length} ) </p>
                  <p className="font-Cabinet font-bold ">Product</p>
                  <p className="font-Cabinet font-bold ">Color</p>
                  <p className="font-Cabinet font-bold ">Amount</p>
                </div>

                <div className="font-Cabinet ">
                  <button className="font-bold" onClick={() => { setCartClicked(false) }}>Close</button>
                </div>

              </div>



            </div>
          </DrawerHeader>



          <div className=" h-full overflow-y-auto px-5">

            {

              cartProducts.map((prod) => (
                <div
                  key={prod.product_id}
                  className="animate-fade-in "

                >
                  <RecommendedProducts product={prod} setCartProducts={setCartProducts} />
                </div>
              ))

            }
          </div>

          <div className="w-full flex flex-col justify-center items-center     my-5  font-Cabinet py-5 px-15 ">


            {

              cartProducts.length === 0 ?




                (


                  <div className="w-1/2 my-2 justify-center ">
                    <div className="flex justify-center w-full font-bold mb-10 text-3xl items-center gap-5">

                      <p className="">Cart is Empty </p>
                      {/* <div><ShoppingCart className="font-bold"></ShoppingCart></div> */}
                    </div>
                    <a href="/products">
                      <button className=" w-full bg-black text-pink-200 text-center  font-bold text-lg hover:bg-zinc-800  px-5 py-3 w-full transition-transform duration-300 active:scale-95">Browse products</button>
                    </a>
                  </div>
                )

                :
                (
                  <>
                    <div className="flex justify-start   px-5  my-2 gap-90">
                      <p className="font-generalSans font-bold text-sm">Estimated total</p>
                      <p className="font-generalSans font-bold text-sm"> EGP
                        {cartProducts.reduce((total, prod) => total + prod.base_price * (prod.quantity ?? 1), 0).toFixed(2)}
                      </p>
                    </div>

                    <div className="w-1/2 my-2">
                      <a href="/Checkout">
                        <button className=" w-full bg-black text-pink-200 text-center  font-bold text-lg hover:bg-zinc-800  px-5 py-3 w-full transition-transform duration-300 active:scale-95">Proceed to Checkout</button>
                      </a>
                    </div>

                    <div className="">
                      <p className="text-sm  text-start font-bold text-gray-500">

                        Shipping will be calculated in the next step.
                      </p>
                    </div>
                  </>
                )



            }

          </div>


          {/* your cart content here */}
        </DrawerContent>
      </Drawer>

      {isMobile && (
        <>

          <div className={` ${isOtherPage ? "" : "fixed top-0 right-0 left-0 z-50 "} `}>
            <TopBar />
            <motion.nav
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.7,
                scale: { type: "spring", visualDuration: 1, bounce: 0 },
              }}
              className={` flex  py-5 px-5  justify-items-center  justify-between transition-colors duration-300 items-center
      ${isScrolled || isOtherPage ? "bg-pink-100 text-pink-300" : " shadow-card text-white "}
    `}
            >
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="font-JetBrains-Mono uppercase font-lg bg-transparent">Menu</NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="w-96">
                        {navLinksLeft.map((link) => (
                          <a key={link.label} href={link.link} className="block px-4 py-2">
                            <p className="uppercase  font-bold font-Cabinet active:text-pink-100 transition-all duration-300 text-black">
                              {link.label}
                            </p>
                          </a>
                        ))}


                        <hr className="my-2 mx-5 text-black" />
                        {navLinksRight.map((link) => (
                          <a key={link.label} href={link.link} className="block px-4 py-2">
                            <p className="uppercase font-bold font-Cabinet active:text-pink-100 transition-all duration-300 text-black ">
                              {link.label}
                            </p>
                          </a>
                        ))}

                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>

              </NavigationMenu>




              <div className=" w-[128px]  flex justify-center items-center  ">
                <a href="/">
                  <p className="text-4xl font-panchang">TEDD</p>
                  {/* <img
                  src={mockLogo}
                  alt=""
                  className={` 
 ${isScrolled ? "" : "brightness-0 invert"}`}
                /> */}
                </a>
              </div>

              <div className="flex gap-10 ">
                <p onClick={displayDrawer} className=" uppercase font-bold font-Cabinet active:text-pink-100 transition-all duration-300">
                  {`Cart (${JSON.parse(localStorage.getItem("cart") || "[]").length === 0 ? 0 : JSON.parse(localStorage.getItem("cart") || "[]").length}) `}
                </p>
              </div>
            </motion.nav>


          </div>
          <Drawer direction="right" open={cartClicked} onOpenChange={setCartClicked}>
            <DrawerContent className=" h-full w-screen sm:w-[500px] ">
              <DrawerHeader>
                <div className=" w-full ">

                  <div className="flex font-Cabinet  justify-between px-7 items-center ">
                    <div className="flex gap-30">

                      <p className="font-Cabinet font-bold">Your Cart ( {JSON.parse(localStorage.getItem("cart") || "[]").length === 0 ? 0 : JSON.parse(localStorage.getItem("cart") || "[]").length} ) </p>

                    </div>

                    <div className="font-Cabinet ">
                      <button className="font-bold" onClick={() => { setCartClicked(false) }}>Close</button>
                    </div>

                  </div>



                </div>
              </DrawerHeader>





              {
                cartProducts.length === 0 ?

                  (

                    (
                      <>

                        <div className="h-full flex items-center px-2">


                          <div className="  w-full  my-2 justify-center items-center  font-Cabinet font-bold  ">
                            <div className="flex justify-center w-full font-bold mb-10 text-3xl items-center gap-5 ">

                              <p className="">Cart is Empty </p>
                              {/* <div><ShoppingCart className="font-bold"></ShoppingCart></div> */}
                            </div>
                            <a href="/products">
                              <button className=" w-full bg-black text-pink-200 text-center  font-bold text-lg hover:bg-zinc-800  px-5 py-3  transition-transform duration-300 active:scale-95">Browse products</button>
                            </a>
                          </div>
                        </div>
                      </>

                    )
                  )

                  :

                  (
                    <>
                      <div className=" h-full overflow-y-auto">

                        {cartProducts.map((prod) => (

                          <div
                            key={prod.product_id}
                            className="animate-fade-in "

                          >
                            <RecommendedProducts product={prod} setCartProducts={setCartProducts} />
                          </div>
                        ))

                        }
                      </div>
                      <div className="w-full flex justify-center      my-5  font-Cabinet py-5 px-15 ">
                        <div className="w-fit flex flex-col gap-1 mx-10 ">

                          <div className="flex px-5  w-full justify-between">
                            <p className="font-generalSans font-bold text-sm">Estimated total</p>

                            <p className="font-generalSans font-bold text-sm">                                    
                              <span className="text-xs text-gray-500 mx-2">EGP</span>
                              {cartProducts.reduce((total, prod) => total + prod.base_price * (prod.quantity ?? 1), 0).toFixed(2)}</p>
                          </div>
                          <div className=" w-[300px]  flex justify-center">
                            <a href="/checkout">
                              <button className=" w-full bg-black text-pink-200 text-center  font-bold text-lg hover:bg-zinc-800  px-5 py-3 w-full transition-transform duration-300 active:scale-95">Proceed to Checkout</button>
                            </a>
                          </div>
                          <div className=" w-full  ">
                            <p className="text-sm  text-center font-bold text-gray-500">

                              Shipping will be calculated in the next step.
                            </p>
                          </div>
                        </div>
                      </div>
                    </>

                  )


              }




              {/* your cart content here */}
            </DrawerContent>
          </Drawer>
        </>



      )}
    </>
  );
}

export default NavBar;
