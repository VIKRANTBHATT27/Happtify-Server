// import xlsx from "xlsx";
import { connectMongoDb } from "./config/mongoose.connnection.js";
import { auth } from 'express-openid-connect';
import express from "express"

import dotenv from "dotenv";
dotenv.config();

await connectMongoDb();
  

const port = process.env.PORT || 8080;
const app = express();


// // Apply the auth middleware
// app.use(auth(config));

// // Home route - public
// app.get('/', (req, res) => {
//     res.send(req.oidc.isAuthenticated() ? 'Logged in' : 'Logged out');
// });

app.listen(port, () => console.log(`Server running at http://localhost:${port}`));

// import Product from "./src/model/productModel.js";

// import fs from "fs";

// const file = JSON.parse(fs.readFileSync("./public/final_products.json", "utf-8"));

// console.log("total products", file.length);

// const filteredData = file.map(product => ({ 
//     productId: product.item_id,
//     productName: product.name,
//     category: product.category,
//     price: product.price.toFixed(2),
//     avg_rating: product.avg_rating.toFixed(1),
//     description: product.description,
//     isActive: true,
//     stockQuantity: Math.floor(Math.random()*10 + 11)
//  }));
 
//  async function seedData() {
//     try {
//         await Product.deleteMany({}); // Clear old data
//         await Product.insertMany(filteredData);
//         console.log(`Successfully seeded ${filteredData.length} products into MongoDB!`);
//         process.exit();
//     } catch (err) {
//         console.error("Error seeding data:", err);
//         process.exit(1);
//     }
// }

// seedData();

// console.log("filteredData: ", filteredData);

// async function seedData() {
//     const workbook = xlsx.readFile('./public/Online-Retail.xlsx'); 
//     const sheetName = workbook.SheetNames[0];
//     const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);

//     console.log(`Total rows found: ${data.length}`);

//     const cleanedProducts = new Map();
//     let count = 0;

//     for (const row of data) {
//         // FILTER: Skip negatives and rows without descriptions
//         if (row.Quantity > 0 && row.Description && count < 350) {
            
//             const name = row.Description.trim();
//             const stockCode = row.StockCode;

//             // Only add if we haven't seen this product yet (to get 150 UNIQUE items)
//             if (!cleanedProducts.has(stockCode)) {
                
//                 // SMART METADATA: Categorize based on keywords
//                 let category = "General Gift";
//                 if (name.includes("HEART")) category = "Home Decor";
//                 if (name.includes("MUG") || name.includes("CUP")) category = "Kitchenware";
//                 if (name.includes("CHRISTMAS")) category = "Holiday";
//                 if (name.includes("BAG") || name.includes("TOTE")) category = "Accessories";

//                 cleanedProducts.set(stockCode, {
//                     name: name.toLowerCase().split(' ').map(s => s.charAt(0).toUpperCase() + s.substring(1)).join(' '),
//                     price: row.UnitPrice || 9.99,
//                     stockCode: stockCode,
//                     category: category,
//                     // TIER 1 IMAGE FALLBACK: Unsplash search by name
//                     image: `https://source.unsplash.com/featured/?gift,${name.replace(/\s+/g, ',')}`,
//                     totalSold: row.Quantity,
//                     rating: parseFloat((Math.random() * (5 - 3.8) + 3.8).toFixed(1)) // Generate 3.8 - 5.0 rating
//                 });
//                 count++;
//             }
//         }
//     }

//     // 4. Insert into MongoDB
//     await Product.deleteMany({}); // Clear old data
//     await Product.insertMany(Array.from(cleanedProducts.values()));
    
//     console.log(`Successfully seeded ${cleanedProducts.size} products into MongoDB!`);
//     process.exit();
// }

// seedData().catch(err => console.error(err));

