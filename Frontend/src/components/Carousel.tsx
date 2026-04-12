import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState, useRef, useEffect } from 'react';


function Carousel({children : slides }) {

    useEffect(() => {
        const interval = setInterval(next, 3000);
        return () => clearInterval(interval);
    }, []);

    
    const [curr, setCurr] = useState(0);
    const touchStartX = useRef(0);
    const touchEndX = useRef(0);

     const prev = () => setCurr(curr => curr === 0 ? slides.length-1: curr-1);
     const next = () => setCurr(curr => curr === slides.length-1 ? 0: curr+1);

     const handleTouchStart = (e) => {
       touchStartX.current = e.targetTouches[0].clientX;
     };

     const handleTouchEnd = (e) => {
       touchEndX.current = e.changedTouches[0].clientX;
       handleSwipe();
     };

     const handleSwipe = () => {
       const difference = touchStartX.current - touchEndX.current;
       const isLeftSwipe = difference > 50;
       const isRightSwipe = difference < -50;

       if (isLeftSwipe) {
         next();
       }
       if (isRightSwipe) {
         prev();
       }
     };

  return (
    <>
    
    <div 
      className='overflow-hidden relative h-[600px]  '
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >

        <div className='flex w-full transition-transform ease-out duration-500' style={{transform: `translateX(-${curr*100}%)`}}>
          {slides.map((slide, index) => (
            <div key={index} className='w-full flex-shrink-0'>{slide}</div>
          ))}
        </div>
        <div className='absolute inset-0 flex items-center justify-between px-5  '>
            <button className='  rounded-full' onClick={prev}>
                <ChevronLeft size={30} color='pink'></ChevronLeft>
            </button>
            <button className='    rounded-full' onClick={next}>
                    <ChevronRight size={30} color='pink' >  </ChevronRight>
            </button>
        </div>

        <div className='absolute bottom-6  w-full px-5'>
          <div className='flex items-center justify-cenetr gap-1 justify-center w-full'>
              {
                slides.map((_,index) =>(
                  <div 
                    key={index}
                    className={`
                    transition-all w-30         
                    ${curr === index ? " bg-pink-300 p-1" : "bg-white"}
                    `}
                  >
                      {_}                      
                  </div>
                ))
              }
          </div>

        </div>
    </div>
    </>
  )
}

export default Carousel