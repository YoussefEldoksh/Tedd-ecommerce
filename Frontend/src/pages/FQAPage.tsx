
import Footer from '@/components/Footer';
import NavBar from '@/components/NavBar'

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { useIsMobile } from '@/hooks/use-mobile';
import axios from 'axios'
import { useEffect, useState } from 'react'




function FQAPage() {
    
    const isMobile = useIsMobile();
    const [fqaItems, setFqaItems] = useState([]);

    useEffect(() => {
    const getFQAs = async ()=>{
        try {            
            const response = await axios.get('http://localhost:3000/fqa');
            const data = await response.data;
            console.log('FQA data:', data);
            


            setFqaItems(data);


        } catch (error) {
            console.error('Error fetching FQA:', error);
        }
    }

    getFQAs();
},[])

    return (
        <>
            <NavBar isOtherPage={true}></NavBar>
            <div className="w-full h-screen flex flex-col items-center py-10 mt-10 ">
                <div className='py-2'>
                    <p className='font-Cabinet font-bold text-xl text-gray-500'>TRUSTED BY</p>
                </div>
                <div className='w-1/2 mb-10 justify-center flex items-center  '>
                    <p className={` ${isMobile ? 'text-3xl' : 'text-5xl'} text-center font-panchang uppercase font-bold text-gray-500 italic `}>Frequently Asked Questions</p>
                </div>

                <div className={`${isMobile ? 'w-full' : 'w-1/2'} w-full  flex items-center justify-center  `}>
                    <div className={ ` flex flex-col ${isMobile ? 'w-2/3' : 'w-1/2'} items-center justify-center  `}>
                        <div className='overflow-y-auto custom-scrollbar p-2 h-[300px] w-full  flex flex-col items-center justify-start gap-3 
                         '>

                            {fqaItems.map((item) => (
                        <Accordion 
                            type="single"
                            collapsible
                            className=" max-w-2xl rounded-lg border-3 border-pink-200 w-full my-1 text-gray-500"
                            defaultValue="billing"
                        >
                                <AccordionItem
                                    key={item.question_id}
                                    value={item.question_id.toString()}
                                    className="border-b px-4 last:border-b-0 "
                                >
                                    <AccordionTrigger>{item.question}</AccordionTrigger>
                                    <AccordionContent>{item.answer}</AccordionContent>
                                </AccordionItem>
                        </Accordion>
                            )
                            
                        )
                        }
                        </div>
                    </div>
                </div>
            </div>
            <Footer></Footer>
        </>
    )
}

export default FQAPage