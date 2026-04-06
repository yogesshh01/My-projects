const mongoose = require("mongoose");


const orderSchema = new mongoose.Schema({
    userid: String,
    product: Array,
    totalamount: Number,
    paymentStatus: String,
})

module.exports = mongoose.model("Order " , orderSchema);