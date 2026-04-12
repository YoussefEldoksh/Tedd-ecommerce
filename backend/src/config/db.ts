import mysql from "mysql2";
import ProductDTO from "../shared/util/DTOs/product.ts";
import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";
import ShadeDTO from "../shared/util/DTOs/shades.ts";
import ProductImageDTO from "../shared/util/DTOs/images.ts";
import multer from "multer";
dotenv.config();

const upload = multer({ storage: multer.memoryStorage() });
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const pool: any = mysql
  .createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "tedd_ecommerce",
  })
  .promise();

async function get_products() {
  const result = await pool.query(`
        SELECT product.*, category.name as category_name
        FROM 
        product JOIN category ON product.category_id = category.category_id
        `);

  const imagesResult = await pool.query(`
        SELECT * FROM product_image
        JOIN product ON product_image.product_id = product.product_id
        `);

  return Promise.all(
    result[0].map(
      async (row: any, index: number) =>
        new ProductDTO(
          row.product_id,
          row.category_id,
          row.category_name,
          imagesResult[0]
            .filter((img: any) => img.product_id === row.product_id)
            .map((img: any) => ({
              image_id: img.image_id,
              url: img.url,
              alt_text: img.alt_text,
              is_primary: img.is_primary === 1 ? true : false,
            })),
          (await getShadesByProductId(row.product_id)).map(
            (shade: any) =>
              new ShadeDTO(shade.name, shade.description, shade.hex_color),
          ),
          row.name,
          row.base_price,
          row.description,
          row.slug,
          row.ingredients,
          row.how_to_use,
        ),
    ),
  );
}

async function get_users() {
  const result = await pool.query(`
        SELECT * FROM user
         
        `);
  return result[0];
}

async function upload_image(
  file: Express.Multer.File,
  product_id: number,
  shade_id: number,
  alt_text: string,
  is_primary: boolean,
) {
  try {
    const res = await new Promise<any>((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: "Tedd_ecommerce" },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        },
      );

      if (!file.buffer || file.buffer.length === 0) {
        reject(
          new Error(
            "File buffer is empty — check Multer memory storage config",
          ),
        );
        return;
      }

      stream.end(file.buffer);
    });

    console.log("Cloudinary upload result:", res);

    await insertImage(
      product_id,
      shade_id,
      res.secure_url,
      alt_text,
      is_primary,
    );

    return res;
  } catch (error) {
    console.error("Error uploading image:", error);
    throw new Error("Error uploading image");
  }
}

async function insertImage(
  product_id: number,
  shade_id: number,
  url: string,
  alt_text: string,
  is_primary: boolean,
) {
  try {
    const [dbRes] = await pool.query(
      `INSERT INTO product_image (shade_id, product_id, url, alt_text, sort_order, is_primary) VALUES (?, ?, ?, ?, ?, ?)`,
      [shade_id, product_id, url, alt_text, 0, is_primary],
    );

    console.log("Database insert result:", dbRes);
    return dbRes;
  } catch (error) {
    console.error("Error inserting image:", error);
    throw new Error("Error inserting image");
  }
}

async function getShadesByProductId(product_id: number) {
  try {
    const [shades] = await pool.query(
      `SELECT name,description,hex_color FROM shade WHERE product_id = ?`,
      [product_id],
    );

    return shades;
  } catch (error) {
    console.error("Error fetching shades:", error);
    throw new Error("Error fetching shades");
  }
}

async function getProductImages(product_id: number) {
  try {
    const [images] = await pool.query(
      `SELECT * FROM product_image WHERE product_id = ?`,
      [product_id],
    );

    return images.map(
      (img: any) =>
        new ProductImageDTO(
          img.product_id,
          img.shade_id,
          img.url,
          img.alt_text,
          img.is_primary === 1 ? true : false,
        ),
    );
  } catch (error) {
    console.error("Error fetching product images:", error);
    throw new Error("Error fetching product images");
  }
}

async function get_product_by_id(product_id: Number) {
  try {
    const result = await pool.query(
      `
        SELECT product.*, category.name as category_name
        FROM 
        product JOIN category ON product.category_id = category.category_id
        WHERE product.product_id = ?
        `,
      [product_id],
    );

    const product = result[0][0];

    console.log("Product query result:", product);

    return Promise.resolve(
      new ProductDTO(
        product.product_id,
        product.category_id,
        product.category_name,
        await getProductImages(product.product_id),
        (await getShadesByProductId(product.product_id)).map(
          (shade: any) =>
            new ShadeDTO(shade.name, shade.description, shade.hex_color),
        ),
        product.name,
        product.base_price,
        product.description,
        product.slug,
        product.ingredients,
        product.how_to_use,
      ),
    );
  } catch (error) {
    console.error("Error fetching product by ID:", error);
    throw error;
  }
}


async function get_fqa() {
  try {
    const result = await pool.query(`SELECT * FROM FQA`);
    return result[0];
  } catch (error) {
    console.error("Error fetching FQA:", error);
    throw error;  
  }

}


export default { get_products, get_users, upload_image, get_product_by_id, get_fqa };
