import { useState, useEffect } from "react";
// import { ChevronDown } from 'lucide-react';
import { motion } from "motion/react";

// import mockLogo from "../assets/logo-1761586356.jpg";
import TopBar from "./TopBar";
import { useIsMobile } from "../hooks/use-mobile";

interface Props{
  isOtherPage:boolean
}

function NavBar({isOtherPage}:Props) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinksLeft = [
    { label: "Products", link: "/products" },
    { label: "Accessories", link: "/products" },
    { label: "About", link: "/products" },
  ];
  const navLinksRight = [
    { label: "Contact", link: "/products" },
    { label: "Account", link: "/products" },
    { label: "Cart(0)", link: "/products" },
  ];

  // const options = [
  //   "Shop All",
  //   "Lip Balm",
  //   "Lip Gloss"
  // ]

  return (
    <>
      {!isMobile && (
        <div className="fixed top-0 right-0 left-0 z-50">
          <TopBar />
          <motion.nav
           
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.7,
              scale: { type: "spring", visualDuration: 1, bounce: 0 },
            }}
            className={` flex    items-center justify-between px-20 py-1 transition-colors duration-300  
      ${isScrolled || isOtherPage ? "bg-white text-pink-300" : "bg-card/95  text-pink-300 "}
    `}
          >
            <div className="flex gap-10 ">
              {navLinksLeft.map((link) => (
                <a href={link.link}>
                  <p className="uppercase font-medium font-JetBrains-Mono hover:text-pink-300 transition-all duration-300">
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
                  <p className="uppercase font-medium font-JetBrains-Mono hover:text-pink-300 transition-all duration-300  ">
                    {link.label}
                  </p>
                </a>
              ))}
            </div>
          </motion.nav>
        </div>
      )}

      {isMobile && (
        <div className="fixed top-0 right-0 left-0 z-50 ">
          <TopBar />
          <motion.nav
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.7,
              scale: { type: "spring", visualDuration: 1, bounce: 0 },
            }}
            className={` flex  py-5 px-5  justify-items-center  justify-between transition-colors duration-300 items-center
      ${isScrolled || isOtherPage ? "bg-white text-pink-300" : "bg-card/95 shadow-card text-white "}
    `}
          >
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="transition-all duration-300 uppercase font-JetBrains-Mono font-medium active:text-pink-100"
            >
              {isOpen ? "Close" : "Menu"}
            </button>

            {/* Mobile Menu */}
            {!!isOpen && (
              <div className="absolute top-full left-0 right-0 bg-white  transition-all duration-500 ">
                {navLinksLeft.map((link) => (
                  <a key={link.label} href={link.link} className="block px-4 py-2">
                    <p className="uppercase  font-JetBrains-Mono font-medium active:text-pink-100 transition-all duration-300 text-black">
                      {link.label}
                    </p>
                  </a>
                ))}
                <hr className="my-2 mx-5 text-black" />
                {navLinksRight.map((link) => (
                  <a key={link.label} href={link.link} className="block px-4 py-2">
                    <p className="uppercase font-JetBrains-Mono font-medium active:text-pink-100 transition-all duration-300 text-black">
                      {link.label}
                    </p>
                  </a>
                ))}
              </div>
            )}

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
              <a href="">
                <p className="font-JetBrains-Mono uppercase font-medium active:text-pink-100 transition-all duration-300">
                  {"Cart (0)"}
                </p>
              </a>
            </div>
          </motion.nav>
        </div>
      )}
    </>
  );
}

export default NavBar;
