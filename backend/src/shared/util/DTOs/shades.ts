

export default class ShadeDTO {
    private name: string;
    private description: string;
    private hex_color: string;

    constructor(
        name: string,
        description: string,
        hex_color: string
    ) {
        this.name = name;
        this.description = description;
        this.hex_color = hex_color;
    }
    
}