import ProductCard from './ProductCard'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useIsMobile } from '../hooks/use-mobile';
import { useRef } from 'react';

interface Props{
  isGrid:boolean
}

function ProductsSection({isGrid}:Props) {

      const isMobile = useIsMobile();
      const scrollContainerRef = useRef<HTMLDivElement>(null);
    
    const scroll = (direction: 'left' | 'right') => {
      if (scrollContainerRef.current) {
        const scrollAmount = 300; // Adjust based on card width
        scrollContainerRef.current.scrollBy({
          left: direction === 'left' ? -scrollAmount : scrollAmount,
          behavior: 'smooth'
        });
      }
    };
  return (
    <div className="relative mx-5 py-5">
  {/* Scrollable container */}
  <div ref={scrollContainerRef} className={` ${ isGrid ?  isMobile ?  "grid grid-cols-2" : "grid grid-cols-4 grid-center": "flex justify-center" } overflow-x-auto ${ isMobile ?  "custom-scrollbar" : "overflow-x-hidden"} h-fit-content`}>
    <ProductCard></ProductCard>
    <ProductCard></ProductCard>
    <ProductCard></ProductCard>
    <ProductCard></ProductCard>
    <ProductCard></ProductCard>
    <ProductCard></ProductCard>
  </div>

  {/* Arrow buttons - positioned absolutely on parent */}
  {
    !isMobile && !isGrid &&
  <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-5 pointer-events-none z-10">
    <button onClick={() => scroll('left')} className="flex items-center justify-center backdrop-blur-xl bg-pink-200 h-[50px] w-[50px] pointer-events-auto rounded-full">
      <ChevronLeft></ChevronLeft>
    </button>
    <button onClick={() => scroll('right')} className="flex items-center justify-center bg-pink-200 h-[50px] w-[50px] pointer-events-auto rounded-full">
      <ChevronRight></ChevronRight>
    </button>
  </div>

  }
</div>
  )
}

export default ProductsSection
