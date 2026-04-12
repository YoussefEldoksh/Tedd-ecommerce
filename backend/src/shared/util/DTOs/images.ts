
export default class ProductImageDTO {
    private product_id: number;
    private shade_id: number
    private url: string;
    private alt_text: string;
    private is_primary: boolean;

    constructor(
        product_id: number,
        shade_id: number,
        url: string,
        alt_text: string,
        is_primary: boolean
    ) {
        this.product_id = product_id;
        this.shade_id = shade_id;
        this.url = url;
        this.alt_text = alt_text;
        this.is_primary = is_primary;
    }

    public getProductImage() {
        return {
            product_id: this.product_id,
            shade_id: this.shade_id,
            url: this.url,
            alt_text: this.alt_text,
            is_primary: this.is_primary
        }
    }
}