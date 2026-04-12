import { useIsMobile } from "../hooks/use-mobile"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Truck } from 'lucide-react';
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
    Field, FieldDescription, FieldGroup, FieldLabel,
    FieldContent, FieldSeparator, FieldSet, FieldTitle,
} from "@/components/ui/field"
import {
    Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select"
import { useEffect, useState } from "react";
import CheckoutProductCard from "@/components/CheckoutProductCard";
import NavBar from "@/components/NavBar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { useForm, Controller } from "react-hook-form"
import Footer from "@/components/Footer";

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



interface CheckoutFormData {
    country: string;
    firstName: string;
    lastName: string;
    address: string;
    aptFloorSuite: string;
    city: string;
    state: string;
    postalCode: string;
    phone: string;
    textOffers: boolean;
    email: string;
    emailOffers: boolean;
    deliveryMethod: string;
    paymentMethod: string;
    discountCode: string;
    // Credit card fields
    cardName?: string;
    cardNumber?: string;
    expiryMonth?: string;
    expiryYear?: string;
    cvv?: string;
    saveInfo?: boolean;
}

function CartPage() {
    const [cartProducts, setCartProducts] = useState([]);

    const { register, handleSubmit, control, watch, formState: { errors } } = useForm<CheckoutFormData>({
        defaultValues: {
            country: "",
            firstName: "",
            lastName: "",
            address: "",
            aptFloorSuite: "",
            city: "",
            state: "",
            postalCode: "",
            phone: "",
            textOffers: true,
            email: "",
            emailOffers: true,
            deliveryMethod: "shipping",
            paymentMethod: "COD-pay",
            discountCode: "",
            cardName: "",
            cardNumber: "",
            expiryMonth: "",
            expiryYear: "",
            cvv: "",
            saveInfo: true,
        }
    });

    const paymentMethod = watch("paymentMethod");
    const isCreditCard = paymentMethod === "CreditCard-pay";

    useEffect(() => {
        const stored = JSON.parse(localStorage.getItem("cart") || "[]");
        setCartProducts(stored);
    }, []);

    const isMobile = useIsMobile();

    const onSubmit = (data: CheckoutFormData) => {
        console.log("Form submitted:", data);
        // handle payment / API call here
    };

    const productList = (
        <div className="items-center flex flex-col justify-center gap-2">
            {cartProducts.map((product, i) => (
                <div key={i} className="w-full flex flex-col">
                    <div className="w-full my-2">
                        <div className="h-[1px] bg-black" />
                    </div>
                    <CheckoutProductCard product={product} />
                </div>
            ))}
        </div>
    );

    const priceBreakdown = (cartProducts: Product[], extraClass = "") => (
        <div className={`space-y-4 border-t border-gray-200 pt-4 ${extraClass}`}>
            <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Subtotal</span>
                <span className="text-sm font-medium text-gray-900">12085</span>
            </div>
            <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Shipping</span>
                <span className="text-sm font-medium text-gray-900">90</span>
            </div>
            <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Duties</span>
                <span className="text-sm font-medium text-gray-900">220</span>
            </div>
            <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Taxes</span>
                <span className="text-sm font-medium text-gray-900">140</span>
            </div>
            <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                <span className="text-base font-semibold text-gray-900">Total</span>
                <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">EGP</span>
                    <span className="text-base font-bold text-gray-900">
                        {cartProducts.reduce((total, prod) => total + prod.base_price * (prod.quantity ?? 1), 0).toFixed(2)}
                    </span>
                </div>
            </div>
        </div>
    );

    return (
        <>
            <NavBar isOtherPage={true} />
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className={`flex ${isMobile ? "flex-col" : ""} overflow-hidden `}>

                    {/* Mobile order summary */}
                    {isMobile && (
                        <div className="w-full border-y">
                            <Accordion type="single" collapsible defaultValue="item-1" className="px-5">
                                <AccordionItem value="item-1">
                                    <AccordionTrigger className="font-Cabinet">Order Summary</AccordionTrigger>
                                    <AccordionContent className="bg-pink-100">
                                        <div className="space-y-6 p-10 font-Cabinet font-bold">
                                            {productList}
                                            <div className="flex gap-3 items-center">
                                                <Field className="flex-1">
                                                    <Input
                                                        placeholder="Discount code or gift card"
                                                        className="p-5 border-gray-500 bg-white"
                                                        {...register("discountCode")}
                                                    />
                                                </Field>
                                                <Button type="button" variant="outline" className="px-6">Apply</Button>
                                            </div>
                                            {priceBreakdown(cartProducts, "px-5 font-bold")}
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>
                        </div>
                    )}

                    {/* Main form section */}
                    <div className={`${isMobile ? "w-full" : "w-2/3 p-5"} overflow-y-auto custom-scrollbar border-r-3`}>
                        <div className="flex flex-col w-full p-5">

                            <p className="font-panchang font-bold text-5xl text-pink-900 my-2">checkout</p>

                            <div className="w-full flex justify-between items-center my-2">
                                <p className="font-Cabinet font-bold text-2xl">Contact Information</p>
                            </div>

                            <div className="mt-4">
                                {/* Country */}
                                <div className="my-2 w-full">
                                    <Controller
                                        name="country"
                                        control={control}
                                        rules={{ required: "Country is required" }}
                                        render={({ field }) => (
                                            <Select onValueChange={field.onChange} value={field.value}>
                                                <SelectTrigger className="w-full p-6">
                                                    <SelectValue placeholder="Country/Region" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectGroup>
                                                        <SelectItem className="font-Cabinet font-bold" value="EG">Egypt</SelectItem>
                                                        <SelectItem className="font-Cabinet font-bold" value="US">United States</SelectItem>
                                                        <SelectItem className="font-Cabinet font-bold" value="UK">United Kingdom</SelectItem>
                                                    </SelectGroup>
                                                </SelectContent>
                                            </Select>
                                        )}
                                    />
                                    {errors.country && <p className="text-red-500 text-xs mt-1">{errors.country.message}</p>}
                                </div>

                                {/* Name */}
                                <div className="flex gap-3 my-2">
                                    <div className="flex-1">
                                        <Input
                                            className="p-6 focus-visible:ring-pink-200 focus-visible:border-pink-200"
                                            placeholder="First Name"
                                            {...register("firstName", { required: "First name is required" })}
                                        />
                                        {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName.message}</p>}
                                    </div>
                                    <div className="flex-1">
                                        <Input
                                            className="p-6 focus-visible:ring-pink-200 focus-visible:border-pink-200"
                                            placeholder="Last Name"
                                            {...register("lastName", { required: "Last name is required" })}
                                        />
                                        {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName.message}</p>}
                                    </div>
                                </div>

                                {/* Address */}
                                <div className="flex gap-3 my-2">
                                    <Input
                                        className="p-6 w-full focus-visible:ring-pink-200 focus-visible:border-pink-200"
                                        placeholder="Address"
                                        {...register("address", { required: "Address is required" })}
                                    />
                                </div>
                                {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>}

                                <div className="flex gap-3 my-2">
                                    <Input
                                        className="p-6 w-full focus-visible:ring-pink-200 focus-visible:border-pink-200"
                                        placeholder="Apt / Floor / Suite"
                                        {...register("aptFloorSuite")}
                                    />
                                </div>

                                {/* City / State / Postal */}
                                <div className="flex gap-3 my-2">
                                    <Input
                                        className="p-6 focus-visible:ring-pink-200 focus-visible:border-pink-200"
                                        placeholder="City"
                                        {...register("city", { required: "City is required" })}
                                    />
                                    <Controller
                                        name="state"
                                        control={control}
                                        render={({ field }) => (
                                            <Select onValueChange={field.onChange} value={field.value}>
                                                <SelectTrigger className="w-full p-6">
                                                    <SelectValue placeholder="State/Governorate" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectGroup>
                                                        <SelectItem className="font-Cabinet font-bold" value="cairo">Cairo</SelectItem>
                                                        <SelectItem className="font-Cabinet font-bold" value="giza">Giza</SelectItem>
                                                        <SelectItem className="font-Cabinet font-bold" value="alex">Alexandria</SelectItem>
                                                    </SelectGroup>
                                                </SelectContent>
                                            </Select>
                                        )}
                                    />
                                    <Input
                                        className="p-6 focus-visible:ring-pink-200 focus-visible:border-pink-200"
                                        placeholder="Postal Code (optional)"
                                        {...register("postalCode")}
                                    />
                                </div>

                                {/* Phone */}
                                <div className="gap-3 my-2">
                                    <Input
                                        className="p-6 focus-visible:ring-pink-200 focus-visible:border-pink-200"
                                        placeholder="Phone"
                                        {...register("phone", { required: "Phone is required" })}
                                    />
                                    <div className="w-full flex gap-3 px-5 my-2">
                                        <Controller
                                            name="textOffers"
                                            control={control}
                                            render={({ field }) => (
                                                <Checkbox
                                                    checked={field.value}
                                                    onCheckedChange={field.onChange}
                                                />
                                            )}
                                        />
                                        <p className="font-Cabinet font-bold text-sm">Text me with news and offers</p>
                                    </div>
                                </div>

                                {/* Email */}
                                <div className="gap-3 my-2">
                                    <Input
                                        className="p-6 focus-visible:ring-pink-200 focus-visible:border-pink-200"
                                        placeholder="Email"
                                        {...register("email", {
                                            required: "Email is required",
                                            pattern: { value: /^\S+@\S+$/i, message: "Invalid email" }
                                        })}
                                    />
                                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                                    <div className="w-full flex gap-3 px-5 my-2">
                                        <Controller
                                            name="emailOffers"
                                            control={control}
                                            render={({ field }) => (
                                                <Checkbox
                                                    checked={field.value}
                                                    onCheckedChange={field.onChange}
                                                />
                                            )}
                                        />
                                        <p className="font-Cabinet font-bold text-sm">Email me with news and offers</p>
                                    </div>
                                </div>
                            </div>

                            <FieldSeparator className="my-2" />

                            {/* Delivery */}
                            <div className="my-2">
                                <p className="font-Cabinet font-bold text-2xl mb-1">Delivery</p>
                                <Controller
                                    name="deliveryMethod"
                                    control={control}
                                    render={({ field }) => (
                                        <RadioGroup value={field.value} onValueChange={field.onChange} className="w-full">
                                            <FieldLabel htmlFor="Ship">
                                                <Field orientation="horizontal">
                                                    <FieldContent>
                                                        <div className="flex gap-5 items-center">
                                                            <FieldTitle>Shipping</FieldTitle>
                                                            <Truck size={18} />
                                                        </div>
                                                        <FieldDescription>We only work with trusted contractors.</FieldDescription>
                                                    </FieldContent>
                                                    <RadioGroupItem value="shipping" id="Ship" />
                                                </Field>
                                            </FieldLabel>
                                        </RadioGroup>
                                    )}
                                />
                            </div>

                            <FieldSeparator className="my-2" />

                            {/* Payment */}
                            <div className="px-3 mt-4 font-Cabinet font-bold">
                                <FieldGroup>
                                    <FieldSet>
                                        <p className="font-Cabinet font-bold text-2xl">Payment Method</p>
                                        <FieldDescription className="font-Cabinet font-bold">
                                            All transactions are secure and encrypted
                                        </FieldDescription>

                                        <Controller
                                            name="paymentMethod"
                                            control={control}
                                            render={({ field }) => (
                                                <RadioGroup value={field.value} onValueChange={field.onChange}>
                                                    <FieldLabel htmlFor="CreditCard-pay">
                                                        <Field orientation="horizontal">
                                                            <FieldContent>
                                                                <FieldTitle className="font-bold">Pay with Credit or Debit Card</FieldTitle>
                                                            </FieldContent>
                                                            <RadioGroupItem value="CreditCard-pay" id="CreditCard-pay" />
                                                        </Field>
                                                    </FieldLabel>

                                                    <FieldLabel htmlFor="COD-pay">
                                                        <Field orientation="horizontal">
                                                            <FieldContent>
                                                                <FieldTitle className="font-bold">Cash On Delivery</FieldTitle>
                                                            </FieldContent>
                                                            <RadioGroupItem value="COD-pay" id="COD-pay" />
                                                        </Field>
                                                    </FieldLabel>
                                                </RadioGroup>
                                            )}
                                        />

                                        {isCreditCard && (
                                            <FieldGroup>
                                                <Field>
                                                    <FieldLabel className="font-Cabinet font-bold" htmlFor="card-name">Name on Card</FieldLabel>
                                                    <Input
                                                        id="card-name"
                                                        placeholder="Evil Rabbit"
                                                        className="p-6 focus-visible:ring-pink-200 focus-visible:border-pink-200"
                                                        {...register("cardName", { required: isCreditCard ? "Name on card is required" : false })}
                                                    />
                                                    {errors.cardName && <p className="text-red-500 text-xs mt-1">{errors.cardName.message}</p>}
                                                </Field>

                                                <Field>
                                                    <FieldLabel className="font-Cabinet font-bold" htmlFor="card-number">Card Number</FieldLabel>
                                                    <Input
                                                        id="card-number"
                                                        placeholder="1234 5678 9012 3456"
                                                        className="p-6 focus-visible:ring-pink-200 focus-visible:border-pink-200"
                                                        {...register("cardNumber", { required: isCreditCard ? "Card number is required" : false })}
                                                    />
                                                    {errors.cardNumber && <p className="text-red-500 text-xs mt-1">{errors.cardNumber.message}</p>}
                                                    <FieldDescription>Enter your 16-digit card number</FieldDescription>
                                                </Field>

                                                <div className="grid grid-cols-3 gap-4">
                                                    <Field>
                                                        <FieldLabel htmlFor="exp-month">Month</FieldLabel>
                                                        <Controller
                                                            name="expiryMonth"
                                                            control={control}
                                                            rules={{ required: isCreditCard ? "Required" : false }}
                                                            render={({ field }) => (
                                                                <Select onValueChange={field.onChange} value={field.value}>
                                                                    <SelectTrigger id="exp-month">
                                                                        <SelectValue placeholder="MM" />
                                                                    </SelectTrigger>
                                                                    <SelectContent>
                                                                        <SelectGroup>
                                                                            {["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"].map(m => (
                                                                                <SelectItem key={m} value={m}>{m}</SelectItem>
                                                                            ))}
                                                                        </SelectGroup>
                                                                    </SelectContent>
                                                                </Select>
                                                            )}
                                                        />
                                                    </Field>

                                                    <Field>
                                                        <FieldLabel htmlFor="exp-year">Year</FieldLabel>
                                                        <Controller
                                                            name="expiryYear"
                                                            control={control}
                                                            rules={{ required: isCreditCard ? "Required" : false }}
                                                            render={({ field }) => (
                                                                <Select onValueChange={field.onChange} value={field.value}>
                                                                    <SelectTrigger id="exp-year">
                                                                        <SelectValue placeholder="YYYY" />
                                                                    </SelectTrigger>
                                                                    <SelectContent>
                                                                        <SelectGroup>
                                                                            {["2024", "2025", "2026", "2027", "2028", "2029"].map(y => (
                                                                                <SelectItem key={y} value={y}>{y}</SelectItem>
                                                                            ))}
                                                                        </SelectGroup>
                                                                    </SelectContent>
                                                                </Select>
                                                            )}
                                                        />
                                                    </Field>

                                                    <Field>
                                                        <FieldLabel htmlFor="cvv">CVV</FieldLabel>
                                                        <Input
                                                            id="cvv"
                                                            placeholder="123"
                                                            className="focus-visible:ring-pink-200 focus-visible:border-pink-200"
                                                            {...register("cvv", { required: isCreditCard ? "CVV is required" : false })}
                                                        />
                                                        {errors.cvv && <p className="text-red-500 text-xs mt-1">{errors.cvv.message}</p>}
                                                    </Field>
                                                </div>

                                                <div className="font-thin">
                                                    <p>REMEMBER ME</p>
                                                    <div className={`flex items-center gap-3 ${isMobile ? "text-sm" : ""}`}>
                                                        <Controller
                                                            name="saveInfo"
                                                            control={control}
                                                            render={({ field }) => (
                                                                <Checkbox
                                                                    checked={field.value}
                                                                    onCheckedChange={field.onChange}
                                                                />
                                                            )}
                                                        />
                                                        <p>Save my information for a faster checkout next time</p>
                                                    </div>
                                                </div>
                                            </FieldGroup>
                                        )}
                                    </FieldSet>
                                </FieldGroup>
                            </div>
                        </div>

                        <div className="w-full font-bold font-panchang px-5 my-5">
                            <Button
                                type="submit"
                                className="bg-pink-300 w-full text-2xl py-5 text-black rounded-full hover:bg-pink-400"
                            >
                                Pay Now
                            </Button>
                        </div>
                    </div>

                    {/* Desktop cart sidebar */}
                    {!isMobile && (
                        <div className="w-1/3 space-y-6 bg-pink-100 p-10 font-Cabinet font-bold">
                            <div className="text-3xl w-full flex font-panchang text-zinc-500">
                                <p>Cart</p>
                            </div>
                            {productList}
                            <div className="flex gap-3 items-center">
                                <Field className="flex-1">
                                    <Input
                                        placeholder="Discount code or gift card"
                                        className="p-5 border-gray-500 bg-white"
                                        {...register("discountCode")}   
                                    />
                                </Field>
                                <Button type="button" variant="outline" className="px-6">Apply</Button>
                            </div>
                            {priceBreakdown(cartProducts)}
                        </div>
                    )}
                </div>
            </form>

            <Footer></Footer>
        </>
    );
}

export default CartPage;