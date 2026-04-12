


export default class ProductDTO {
    public product_id: string;
    public category: string;
    public image: string;
    public name: string;
    public base_price: number;
    public description: string;
    public variant: string;
    public slug: string;
    public ingredients: string;
    public how_to_use: string;

    constructor(
        product_id: string,
        category: string,
        image: string,
        name: string,
        base_price: number,
        description: string,
        variant: string,
        slug: string,
        ingredients: string,
        how_to_use: string
    ) {
        this.product_id = product_id;
        this.category = category;
        this.image = image;
        this.name = name;
        this.base_price = base_price;
        this.description = description;
        this.variant = variant;
        this.slug = slug;
        this.ingredients = ingredients;
        this.how_to_use = how_to_use;
    }
}
