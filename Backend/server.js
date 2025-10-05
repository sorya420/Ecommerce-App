import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';
import connectDb from './config/mongoDb.js';
import connectCloudinary from './config/cloudinary.js';
import userRouter from './Routes/userRoute.js';
import productRouter from './Routes/productRoute.js';
import cartRouter from './Routes/cartRoute.js';
import OrderRouter from './Routes/orderRoute.js';


// App Config 
const app = express();
const port = process.env.PORT || 8001;
connectDb();
connectCloudinary();
// Middlewares
app.use(express.json());
app.use(cors());

// api endpoints
app.use('/api/user', userRouter);
app.use('/api/product',productRouter);
app.use('/api/cart',cartRouter)
app.use('/api/order',OrderRouter)



app.get('/', (req,res)=>{
    res.send("API is running....");
})


app.listen(port, () => console.log('Listening on port:' +port));