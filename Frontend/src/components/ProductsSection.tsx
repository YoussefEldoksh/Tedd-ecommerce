import ProductCard from './ProductCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useIsMobile } from '../hooks/use-mobile';
import { useRef, useState, useEffect } from 'react';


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
  isGrid: boolean;
  products: Product[];
}

function ProductsSection({ isGrid, products }: Props) {
  const isMobile = useIsMobile();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [curr, setCurr] = useState(0);

  const itemsPerGroup = 3;
  const totalGroups = Math.ceil(products.length / itemsPerGroup);

  const cardWidth = 280;
  const gap = 24;

  // Scroll by full group of 5 cards
  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = (cardWidth + gap) * itemsPerGroup;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  // 🔥 This makes indicators update automatically when you swipe on mobile
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || isGrid) return;

    const handleScroll = () => {
      const scrollLeft = container.scrollLeft;
      const step = cardWidth + gap;
      const currentCardIndex = Math.round(scrollLeft / step);
      const currentGroup = Math.floor(currentCardIndex / itemsPerGroup);

      setCurr(Math.max(0, Math.min(currentGroup, totalGroups - 1)));
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, [isGrid, totalGroups, cardWidth, gap]);

  return (
    <div className="relative mx-5 py-5 ">
      {/* Scrollable container */}
      <div
        ref={scrollContainerRef}
        className={`
          ${isGrid
            ? isMobile
              ? 'grid grid-cols-2 gap-4'
              : 'grid grid-cols-4 gap-6'
            : `flex gap-[24px] overflow-x-auto pb-12 snap-x snap-mandatory no-scrollbar`
          }
          ${isMobile ? '' : 'overflow-x-auto scrollbar-hidden'}
          
          
        `}
      >
        {products.map((product) => (
          <div
            key={product.product_id}
            className={!isGrid ? `flex-shrink-0 ${isMobile ? `w-[${cardWidth}px]` : `w-[400px]`}  snap-start` : ''}
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      {/* Arrows + Indicators (only in carousel mode) */}
      {!isGrid && totalGroups > 1 && (
        <>
          {/* Arrow buttons */}
          <div className="absolute bottom-4 right-0 flex gap-3 z-20">
            <button
              onClick={() => scroll('left')}
              disabled={curr === 0}
              className="flex h-12 w-12 items-center justify-center  disabled:opacity-40 pointer-events-auto"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={() => scroll('right')}
              disabled={curr === totalGroups - 1}
              className="flex h-12 w-12 items-center justify-center  pointer-events-auto"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Indicators – 1 bar = 5 products */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center px-5 z-10 w-full">
            <div className="flex items-center  ">
              {Array.from({ length: totalGroups }).map((_, index) => (
                <div
                  key={index}
                  className={`transition-all duration-300 h-[2px] ${isMobile ? `w-[80px]` : `w-[200px]`} ${curr === index ? 'bg-pink-500 w-16' : 'bg-gray-300 w-8'
                    }`}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default ProductsSection;