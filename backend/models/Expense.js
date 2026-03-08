const mongoose = require("mongoose")

const expenseSchema = new mongoose.Schema({

user:{
type: mongoose.Schema.Types.ObjectId,
ref:"User",
required:true
},

title:{
type:String,
required:true
},

amount:{
type:Number,
required:true
},

category:{
type:String,
enum:["food","transport","shopping","bills","investment","Travel","other"],
default:"other"
},

date:{
type:Date,
default:Date.now
}

},{timestamps:true})

module.exports = mongoose.model("Expense",expenseSchema)