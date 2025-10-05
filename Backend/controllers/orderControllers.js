import orderModel from '../models/orderModel.js';
import userModel from '../models/userModel.js';
import Stripe from "stripe"


//global Variable

const currency = 'inr'
const DeliveryChargers = 10;

// gateway initialise 

const stripe =  new Stripe(process.env.STRIPE_SECRET_KEY)


//placing order usin COD Method

const placeOrder = async (req, res) => {
    try {
        const {userId , items , amount , address} = req.body;
        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentMethod: "COD",
            payment:false,
            date: Date.now()
        }

        const newOrder = new orderModel(orderData)
        await newOrder.save()

        await userModel.findByIdAndUpdate(userId , { cartData: {} })

        res.json({success: true, message:"Order Placed"})


        
    } catch (error) {
        console.log(error)
        res.json({success: false, message:error.message})    
    }

}

//placing order usin Stipe Method

const placeOrderStipe = async (req, res) => {
    try {

       const {userId , items , amount , address} = req.body; 
       const { origin } = req.headers
       

        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentMethod: "Stripe",
            payment:false,
            date: Date.now()
        }
        const newOrder = new orderModel(orderData);
        await newOrder.save();

        const line_items = items.map((item) => ({
            price_data: {
                currency: currency,
                product_data: {
                    name: item.name,
                },
                unit_amount: Number(item.price) * 100
            },
            quantity: item.quantity
        }));

        line_items.push({
                price_data: {
                currency: currency,
                product_data: {
                    name: 'Delivery Charges',
                },
                unit_amount: Number(DeliveryChargers)
            },
            quantity: 1
        })

        const session = await stripe.checkout.sessions.create({
            success_url: `${origin}/verify?success=true&orderId=${newOrder._id}`,
            cancel_url: `${origin}/verify?success=true&orderId=${newOrder._id}`,
            line_items, 
            mode:'payment',

        })
        res.json({success:true, session_url: session.url})

    } catch (error) {
        console.log(error)
        res.json({success:false , message:error.message})
        
    }
}

// verify stipe 
const verifyStipe = async(req, res) => {
    const {orderId, success , userId} = req.body
    try {
        
        if(success == "true"){
            await orderModel.findByIdAndUpdate(orderId , {payment: true});
            await userModel.findByIdAndUpdate(userId,{cartData :{}})
            res.json({success:true});
        }
        else{
            await orderModel.findByIdAndDelete(orderId)
            res.json({success:false})
        }
    } catch (error) {
        console.log(error);
        res.json({success:false, message:error.message})
    }
} 

//placing order usin Razorpay Method

const placeOrderRazorpay = async (req, res) => {
   try {
    res.json({
      success: false,
      message: "Razorpay is not available yet. Please try another payment method.",
    });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
   

}

// All Orders data on Admin Pannel


const allOrders = async (req , res ) => {

    try {
        const orders = await orderModel.find({})
        res.json({success:true,orders})

    } catch (error) {
        console.log(error)
        res.json({success : false , message : error.message})
    }

}

// User Order Data for Frontend


const userOrders = async (req , res ) => {
    try {
        
        const {userId} = req.body;
        const orders = await orderModel.find({ userId })
        res.json({success:true, orders })

    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})
    }
}


// Update Orderstatus  from Admin Pannel

const updateStatus = async (req , res) => {
    try {
        
        const { orderId, status } = req.body

        await orderModel.findByIdAndUpdate(orderId , {status})
        res.json({success:true, message:"Status Updated"})

    } catch (error) {
        
    }
}


export {verifyStipe, placeOrder, placeOrderStipe , placeOrderRazorpay ,allOrders ,userOrders ,updateStatus}