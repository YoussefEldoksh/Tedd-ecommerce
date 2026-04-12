

import ProductImageDTO from "../DTOs/images";
import ShadeDTO from "../DTOs/shades";

export default class ProductDTO {
    private product_id: number;
    private category_id: number;
    private category: string;
    private images: ProductImageDTO[];
    private shades: ShadeDTO[];
    private name: string;
    private base_price: number;
    private description: string;
    private slug: string;
    private ingredients: string;
    private how_to_use: string;
    

    constructor(
          product_id: number,
          category_id: number,
          category: string,
          images: ProductImageDTO[],
          shades: ShadeDTO[],
          name: string,
          base_price: number,
          description: string,
          slug: string,
          ingredients: string,
          how_to_use: string
    ) 
    
    
    {
        this.product_id = product_id;
        this.category_id = category_id;
        this.category = category;
        this.images = images ;
        this.shades = shades;
        this.name = name;
        this.base_price = base_price;
        this.description = description;
        this.slug = slug;
        this.ingredients = ingredients;
        this.how_to_use = how_to_use;
    }

    public getProductId(){
        return {
            product_id: this.product_id,
            category_id: this.category_id,
            category: this.category,
            image: this.images,
            shades: this.shades,
            name: this.name,
            base_price: this.base_price,
            description: this.description,
            slug: this.slug,
            ingredients: this.ingredients,
            how_to_use: this.how_to_use
        }
    }
}
