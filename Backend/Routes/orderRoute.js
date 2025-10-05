import express from 'express'
import {placeOrder, placeOrderStipe , placeOrderRazorpay ,allOrders ,userOrders ,updateStatus, verifyStipe} from '../controllers/orderControllers.js'
import adminAuth from '../middleware/adminAuth.js'
import authUser from '../middleware/auth.js'
 
const OrderRouter = express.Router()


//Admin features
OrderRouter.post('/list',adminAuth,allOrders)
OrderRouter.post('/status',adminAuth,updateStatus)


// Pyament Features 

OrderRouter.post('/place', authUser,placeOrder)
OrderRouter.post('/stripe', authUser,placeOrderStipe)
OrderRouter.post('/razorpay', authUser,placeOrderRazorpay)

//user Features 
OrderRouter.post('/userorders' , authUser,userOrders)

// verify payment 
OrderRouter.post('/verifyStripe' , authUser ,verifyStipe)

export default OrderRouter