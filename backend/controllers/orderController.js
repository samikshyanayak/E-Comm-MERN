import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";

// placing orders using COD method
const placeOrder = async (req, res) => {
    try {
        
        const { userId, items, amount, address} = req.body;

        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentMethod:"COD",
            payment: false,
            date: Date.now()
        }

        const newOrder = new orderModel(orderData)
        await newOrder.save()

        await userModel.findByIdAndUpdate(userId,{cartData:{}})

        res.json({success:true,message:"order placed"})

    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})
        
    }

}

//placing orders using Stripe Method
const placeOrderStripe = async (req, res) => {

}

// placing orders using razorpay method
const placeOrderRazorpay = async (req, res) => {

}

//all orders data from Admin panel
const allOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({})
        res.json({success:true,orders})
    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})
        
    }

}

//user order data for frontend
const userOrders = async (req, res) => {
    try {

        const { userId } = req.body

        const orders = await  orderModel.find({ userId })
        res.json({success:true,orders})
        
    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})
        
    }

}

//update order status for admin panel
const updateStatus = async (req, res) => {

}

export { placeOrder, placeOrderStripe, placeOrderRazorpay, allOrders, userOrders, updateStatus }