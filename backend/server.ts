import express, { json, Request, Response } from "express";
import cors from "cors";
import multer from "multer";
import db from "./src/config/db";


const app = express();
const PORT = process.env.PORT || 3000;
const upload = multer({ storage: multer.memoryStorage() });

app.use(cors());
app.use(express.json());

app.get("/products", async (req: Request, res: Response) => {
  try {
    const products = await db.get_products();
    res.json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// app.get("/users", async (req: Request, res: Response) => {
//   try {
//     const users = await db.get_users();
//     res.json(users);
//   } catch (error) {
//     console.error("Error fetching users:", error);
//     res.status(500).json({ error: "Internal server error" });
//   }
// });





app.post("/api/upload", upload.single("image"), async (req: Request, res: Response) => {
  try {
    const file = req.file;
    if (!file) {
      res.status(400).json({ error: "No file uploaded" });
      return;
    }

    const result = await db.upload_image(
      file,
      Number(req.body.product_id),
      Number(req.body.shade_id),
      req.body.alt_text || "",
      req.body.is_primary === 'true' ? true : false,
    );
    res.json({ image_url: result.secure_url });
  } catch (err) {
    console.error("Error uploading image:", err);
    return res.status(500).json({ error: "Failed to upload image" });
  }
});

app.get("/products/:id", async (req: Request, res: Response) => {
  try {
    const product = await db.get_product_by_id(Number(req.params.id));
    console.log('Fetched product:', product);
    console.log('Product ID from request:', req.params.id);
    if (!product) {
      res.status(404).json({ error: "Product not found" });
      return;
    }
    res.json(product);
  } catch (error) {
    console.error("Error fetching product:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});


app.get("/fqa", async (req: Request, res: Response) => {
  try {
    const fqa = await db.get_fqa();
    console.log('Fetched FQA:', fqa);
    res.json(fqa);

  } catch (error) {
    console.error("Error fetching FQA:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
