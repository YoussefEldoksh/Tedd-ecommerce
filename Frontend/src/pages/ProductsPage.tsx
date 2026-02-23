import NavBar from "../components/NavBar";
import video from "../assets/688220_Vj Music Generative Cgi_By_Hayk_Zakoyan_Artlist_HD.mp4";
import {useIsMobile} from "../hooks/use-mobile"
import mobileVideo from "../assets/6554847_Day In The Life Lipstick Fooling Around Photo Booth_By_SeventyFour_Artlist_Vertical_HD.mp4"
import ProductsSection from "../components/ProductsSection";

function ProductsPage() {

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

      <div className="flex justify-between px-5 pb-5">
        <p className="uppercase">Yuumae essentials</p>
        <p className="uppercase"></p>
      </div>

      <div>
          <p className={`uppercase ${isMobile ? "w-full" : "w-1/2" } px-5 text-3xl font-serif font-thin italic mt-[80px]`}>
                Nurture your hair with nature's finest, crafted with pure ingredients, our natural hair care products are free from harsh chemicals, ensuring a gentle yet effective routine.
          </p>
      </div>

      <ProductsSection isGrid={true}></ProductsSection>
    </>
  );
}

export default ProductsPage;
