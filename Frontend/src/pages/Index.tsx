import HeroSection from "../components/HeroSection";
import NavBar from "../components/NavBar";
import { motion } from "motion/react"
import { useIsMobile } from "../hooks/use-mobile"
import ProductsSection from "../components/ProductsSection";


function Index() {

  const isMobile = useIsMobile();



  return (
    <>
      <NavBar isOtherPage={false}></NavBar>
      <HeroSection></HeroSection>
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

        className={`h-full w-full  flex flex-col ${isMobile ? 'text-3xl py-25' : ' px-25 py-35 '}  justify-center    text-black`}>
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className={`text-center ${isMobile ? ' text-left pl-5 ' : 'text-5xl px-25 '}    text-balance font-adobe-garamond-pro `}>
          We started Canyon Coffee in 2016 from our LA apartment inspired by a love of exploration  </motion.p>

        <motion.p
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className={`text-center ${isMobile ? ' text-left pl-5 ' : 'text-5xl px-25 '}    text-balance font-adobe-garamond-pro `}> and experiences that remind us to live from a place of wonder, openness, and possibility. </motion.p>


 
      </motion.div>

      <div className={`${isMobile ? " px-5" : "flex px-10"} justify-between font-adobe-garamond-pro  `}>
        <p className="font-adobe-garamond-pro text-2xl ">Our Bestsellers</p>
        <a href="/products">
          <p className=" underline text-sm font-JetBrains-Mono  decoration-2 underline-offset-4  ">Browse Our Glosses</p>
        </a>
      </div>

      <ProductsSection isGrid={false}></ProductsSection>



      {/* <div>dksn</div>
      <div>dksn</div>
      <div>dksn</div>
      <div>dksn</div>
      <div>dksn</div> */}
    </>
  );
}

export default Index;
