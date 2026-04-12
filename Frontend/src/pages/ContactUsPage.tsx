import Footer from "@/components/Footer"
import NavBar from "@/components/NavBar"
import { Button } from "@/components/ui/button"
import { FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useIsMobile } from "@/hooks/use-mobile"



function ContactUsPage() {

    const isMobile = useIsMobile();
    return (
        <>
            <NavBar isOtherPage={true} ></NavBar>
            {

                !isMobile &&


                <>
                    <div className="w-full px-5  font-generalSans font-bold flex  border-pink-300 bg-pink-50">
                        <div className="w-1/2 my-20  bg-[#FFE4E6] p-5 rounded-l-lg shadow-2xl  ">

                            <div className="font-GeneralSansSemiBold italic text-sm px-2 ">
                                <p>We are all ears</p>
                            </div>

                            <div className="mt-2 mb-4 text-3xl font-GeneralSansSemiBold italic">
                                <p>Are you a customer who needs help? That’s what the TEAM is for.</p>
                            </div>

                            <div className="w-1/2 text-sm px-2">
                                <p>If you’re wondering about an order, our products, or our website, shoot them an email at gTEAM@glossier.com or check out the Help & FAQs section—the answer might be there already!</p>
                            </div>
                            <div className="my-5 text-sm flex px-2">
                                <p className="mr-2">Email:</p>
                                <a href="">
                                    <span className="underline">youssefeldoksh788@gmail.com</span>

                                </a>
                            </div>
                            <div className="my-5 text-sm flex px-2">
                                <p className="mr-2">HQ Address: 233 Spring Street, East 10th Floor, New York, NY 10013, US</p>

                            </div>
                        </div>

                        <div className="w-1/2 py-20 flex flex-col items-center font-bold  justify-center  ">
                            <div className="w-full h-full px-10 py-2 bg-[#FFE4E6] border-l-3 border-l-pink-300     rounded-r-lg flex flex-col items-center justify-center  shadow-2xl">

                                <div className="w-full flex justify-center font-panchang text-3xl py-2 text-black   ">
                                    <p className="italic ">Reach Out</p>
                                </div>

                                <div className=" text-3xl w-full  ">
                                    <FieldLabel htmlFor="input-field-username" className="p-1 font-bold">Username</FieldLabel>
                                    <Input placeholder="Enter text" className="w-full bg-white/30 text-black  placeholder:font-bold py-5 border-white border-2 focus-visible:ring-pink-200 focus-visible:border-pink-50" />

                                </div>

                                <div className="flex gap-5 w-full  ">

                                    <div className=" text-3xl w-full  ">
                                        <FieldLabel htmlFor="input-field-username" className="p-1 font-bold">Email</FieldLabel>
                                        <Input placeholder="Enter text" className="w-full bg-white/30 text-black  placeholder:font-bold py-5 border-white border-2 focus-visible:ring-pink-200 focus-visible:border-pink-50" />

                                    </div>
                                    <div className=" text-3xl w-full  ">
                                        <FieldLabel htmlFor="input-field-username" className="p-1 font-bold">Phone Number</FieldLabel>
                                        <Input placeholder="Enter text" className="w-full bg-white/30 text-black  placeholder:font-bold py-5 border-white border-2 focus-visible:ring-pink-200 focus-visible:border-pink-50" />

                                    </div>
                                </div>

                                <div className=" text-3xl w-full    ">
                                    <FieldLabel htmlFor="feedback" className="p-1 font-bold">Feedback</FieldLabel>
                                    <Textarea
                                        id="feedback"
                                        placeholder="Your feedback helps us improve..."
                                        rows={4}
                                        className="bg-white/30  placeholder:font-bold py-5 text-black  border-white border-2 focus-visible:ring-pink-200 focus-visible:border-pink-50"
                                    />
                                    <FieldDescription>
                                        Share your thoughts about our service.
                                    </FieldDescription>

                                </div>

                                <div className="w-full my-5">
                                    <Button className="w-full bg-white/30 border-white text-[#0B1723] text-xl font-panchang hover:text-black border-3 hover:border-white hover:bg-white ">Shoot !!</Button>
                                </div>
                            </div>


                        </div>


                    </div>


                </>
            }

            {
                isMobile &&
                <>


                    <div className="px-2 font-generalSans font-bold">

                        <div className="mt-10 mb-4 text-3xl font-GeneralSansSemiBold italic  ">
                            <p>Are you a customer who needs help? That’s what the Cutomer Service TEAM is for.  </p>
                        </div>

                        <div className=" text-lg mt-5 px-2">
                            <p>If you’re wondering about an order, our products, or our website </p>
                        </div>
                        <div className="flex my-5 p-5 gap-2 bg-[#FFE4E6] mx-5 rounded-lg shadow-2xl ">
                            <div className="p-3">

                                <div className="    flex flex-col justify-center  pt-5 ">

                                    <div className="flex ">

                                        <p className=" font-panchang text-4xl italic text-right">Reach out</p>
                                    </div>
                                    <div className=" text-3xl w-full   ">
                                        <FieldLabel htmlFor="input-field-username" className="p-1 font-bold">Email</FieldLabel>
                                        <Input placeholder="example@mail.com" className="w-full bg-white/30 border-white text-black   placeholder:font-bold py-5  border-2 focus-visible:ring-pink-200 focus-visible:border-pink-50 focus:bg-white" />

                                    </div>

                                    <div className="flex gap-5 w-full  my-2">

                                        <div className=" text-3xl w-full  ">

                                            <FieldLabel htmlFor="input-field-username" className="p-1 font-bold">Username</FieldLabel>
                                            <Input placeholder="Username" className="w-full bg-white/30 border-white text-black  placeholder-red-300 py-5  border-2 focus-visible:ring-pink-200 focus-visible:border-pink-50 focus:bg-white" />

                                        </div>
                                        <div className=" text-3xl w-full  ">
                                            <FieldLabel htmlFor="input-field-username" className="p-1 font-bold ">Phone Number</FieldLabel>
                                            <Input placeholder="(eg.+20) 12345678" className="w-full bg-white/30 border-white text-black   py-5  border-2 focus-visible:ring-pink-200 focus-visible:border-pink-50 focus:bg-white" />

                                        </div>
                                    </div>

                                    <div className=" text-3xl w-full   my-2">
                                        <FieldLabel htmlFor="feedback" className="p-1 font-bold">Your thoughts</FieldLabel>
                                        <Textarea
                                            id="feedback"
                                            placeholder="Your feedback helps us improve..."
                                            rows={4}
                                            className="bg-white/30 border-white placeholder-red-300 py-5 text-black  border-2 focus-visible:ring-pink-200 focus-visible:border-pink-50 focus:bg-white"
                                        />
                                        <FieldDescription>

                                        </FieldDescription>

                                    </div>


                                    <div className="w-full my-5">
                                        <Button className="w-full bg-white/30 border-white text-black text-xl font-panchang active:text-black border-3 active:border-white active:bg-white ">Shoot !!</Button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="w-full flex justify-center font-bold text-2xl py-2 font-GeneralSansSemiBold">
                            <p>OR</p>
                        </div>
                        <div>
                            <p className="px-2 font-bold text-lg">

                                shoot us an email or check out the Help & FAQs section—the answer might be there already!
                            </p>
                        </div>


                        <div className="my-5 text-sm flex px-2">
                            <p className="mr-2">Email:</p>
                            <a href="">
                                <span className="underline">youssefeldoksh788@gmail.com</span>

                            </a>
                        </div>
                        <div className="my-5 text-sm flex px-2">
                            <p className="mr-2">HQ Address: 233 Spring Street, East 10th Floor, New York, NY 10013, US</p>

                        </div>






                    </div>



                </>
            }
            <Footer></Footer>
        </>
    )
}

export default ContactUsPage