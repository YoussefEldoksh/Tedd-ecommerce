import { useIsMobile } from "@/hooks/use-mobile";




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
  product: Product;
  setCartProducts: React.Dispatch<React.SetStateAction<Product[]>>;

}


function RecommendedProducts({ product, setCartProducts }: Props) {

  const isMobile = useIsMobile();

  const decreaseProductCount = () => {
    setCartProducts((prev) => {
      const updated = prev
        .map((item) =>
          item.product_id === product.product_id ? { ...item, quantity: (item.quantity ?? 1) - 1 } : item
        )
        .filter((item) => (item.quantity ?? 0) > 0);

      localStorage.setItem("cart", JSON.stringify(updated));
      return updated;
    });
  };

  const increaseProductCount = () => {
    setCartProducts((prev) => {
      const updated = prev.map((item) =>
        item.product_id === product.product_id ? { ...item, quantity: (item.quantity ?? 1) + 1 } : item
      );
      localStorage.setItem("cart", JSON.stringify(updated));
      return updated;
    });
  };

  const removeProduct = () => {
    setCartProducts((prev) => {
      const updated = prev.filter((item) => item.product_id !== product.product_id);
      localStorage.setItem("cart", JSON.stringify(updated));
      return updated;
    });
  };
  return (
    <>
      <div className=" w-full px-4 md:px-8">
        <div className="h-[1px] bg-gray-300" />
      </div>

      <div className="flex  sm:flex-row py-3  items-center">
        {/* Image */}
        <div className={` sm:w-[150px] md:w-[220px] ${isMobile ? "px-2 " : "px-6 sm:px-8 md:px-12"} flex   `}>
          <img src={product.images[0]?.url} alt={product.name} className="object-cover w-full max-w-[100px] sm:max-w-full" />
        </div>

        {/* Details */}
        <div className="flex  sm:flex-row justify-between font-Cabinet px-4 md:px-10 py-2 w-full font-bold gap-3">
          <div className="flex flex-col sm:flex-row items-start sm:items-center w-full gap-3 sm:gap-10 md:gap-27">

            <p className="text-sm md:text-base">Lip Gloss</p>
            <p className="text-sm md:text-base text-center">{product.slug}</p>

            {/* Quantity Controls */}
            <div className="flex items-center gap-2 md:gap-3">
              <button className="h-6 w-6 p-0 cursor-pointer text-sm md:text-base" onClick={decreaseProductCount}>−</button>
              <span className="w-6 text-center text-sm font-medium">{product.quantity}</span>
              <button className="h-6 w-6 p-0 cursor-pointer text-sm md:text-base" onClick={increaseProductCount}>+</button>
              <button className="text-xs md:text-sm text-gray-900 underline hover:no-underline cursor-pointer"
                onClick={removeProduct}
              >
                Remove
              </button>
            </div>
          </div>

          {/* Price */}
          <div className="sm:ml-auto flex justify-center items-center gap-1">
            <p className="text-sm md:text-base">EGP</p>
            <p className="text-sm md:text-base">{product.base_price}</p>
          </div>
        </div>
      </div>
    </>
  );
}
export default RecommendedProducts