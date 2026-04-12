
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

interface ProductCardProps {
    product: Product
}

export default function CheckoutProductCard({product}: ProductCardProps) {
  return (
    <div className="flex items-center gap-4 rounded-lg  p-4 w-full ">
      {/* Badge */}
      {/* {product.id !== undefined && (
        <div className="absolute top-2 left-2 flex h-6 w-6 items-center justify-center rounded-full bg-black text-white text-xs font-semibold">
          {product.id}
        </div>
      )} */}

      {/* Product Image */}
      <div className="relative h-15 w-15  flex-shrink-0 rounded border border-gray-300 bg-white">
        {product.images && product.images.length > 0 ? (
          <img
            src={product.images[0].url}
            alt={product.name}
            className="object-cover"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center text-gray-400">
            <svg
              className="h-8 w-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="m4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col">
        <h3 className="text-base font-semibold text-gray-900">{product.name}</h3>
        <p className="text-sm text-gray-500">{product.category}</p>
      </div>

      {/* Price */}
      <div className="flex-shrink-0">
        <p className="text-right text-base font-semibold text-gray-900">
          EGP {product.base_price} x {product.quantity}
        </p>
      </div>
    </div>
  );
}
