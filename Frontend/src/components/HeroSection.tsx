import video from "../assets/6585690_Lips Bubbles Inside Boat_By_AMÉLIE_LEMAIRE_Artlist_HD.mp4";
import { useIsMobile } from "../hooks/use-mobile";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

import mobileVideo from "../assets/288f7191-410d-46b2-82bd-0550b3800e8a.mp4"
function HeroSection() {
  const isMobile = useIsMobile();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden  ">
      <div className="absolute inset-0 overflow-hidden ">
        <video
          // src="/HeroSectionVideo.mp4"
          src={ isMobile ? mobileVideo : video}
          autoPlay
          muted
          loop
          playsInline
          webkit-playsinline="true"
          preload="auto"
          className={`${isMobile ? 'w-full h-full' : 'w-full h-full '}  object-cover `}
        />

        {/* <img src="/HeroImage.png" className="w-full h-full object-cover" /> */}

        {/* <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/80 to-black/80" /> */}
      </div>
      {!isMobile && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.5,
            scale: { type: "spring", visualDuration: 3, bounce: 0 },
          }}
          className="absolute z-2  text-center "
        >
          <p className="uppercase text-white text-2xl font-montserrat ">
            Glossed Into Existence
          </p>
          <p className="uppercase text-white text-4xl font-adobe-garamond-pro ">
            TEDD transforms your lip care
          </p>
          <p className="uppercase text-white text-4xl font-adobe-garamond-pro ">
            routine into a holistic, sensory and
          </p>
          <p className="uppercase text-white text-4xl font-adobe-garamond-pro ">
            mindful ritual thanks to its SEED
          </p>
          <p className="uppercase text-white text-4xl font-montserrat ">
            BIOME COMPLEX™
          </p>
          <p className="uppercase text-white text-4xl font-montserrat ">
            TECHNOLOGY.
          </p>
          <a href="">
            <button className=" uppercase mt-5 text-xl bg-pink-300 py-5 px-8 flex items-center justify-self-center hover:bg-black hover:text-pink-300  transition-colors duration-300 ">
              {`discover ritual `}
              <span className="ml-2">
                <ArrowRight />
              </span>{" "}
            </button>
          </a>
        </motion.div>
      )}
      {isMobile && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay:2.5,
            duration: 3,
            scale: { type: "spring", visualDuration: 1, bounce: 0 },
          }}
          className="absolute z-2  text-center "
        >
          <p className="uppercase text-white text-2xl font-montserrat ">
            Glossed Into Existence
          </p>
          <p className="uppercase text-white text-3xl font-adobe-garamond-pro ">
            Yuumae transforms your
          </p>
          <p className="uppercase text-white text-3xl font-adobe-garamond-pro ">
            lip care routine into a
          </p>
          <p className="uppercase text-white text-3xl font-adobe-garamond-pro ">
            holistic, sensory
          </p>
          <p className="uppercase text-white text-3xl font-adobe-garamond-pro ">
            and mindful ritual
          </p>

          <p className="text-white text-3xl font-montserrat ">BIOME COMPLEX™</p>
          <p className="text-white text-3xl font-montserrat ">TECHNOLOGY.</p>
          <div className="w-full flex justify-center">
            <a href="">
              <button className=" uppercase mt-5 text-xl bg-pink-300 py-5 px-8  font-montserrat flex items-center active:bg-black active:text-pink-300  transition-colors duration-100 ">
                {" "}
                {`discover ritual `}{" "}
                <span className="ml-2">
                  <ArrowRight />
                </span>{" "}
              </button>
            </a>
          </div>
        </motion.div>
      )}
    </section>
  );
}

export default HeroSection;
