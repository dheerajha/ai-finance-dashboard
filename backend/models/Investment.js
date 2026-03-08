const mongoose = require("mongoose")

const investmentSchema = new mongoose.Schema({

user:{
type: mongoose.Schema.Types.ObjectId,
ref:"User",
required:true
},

name:{
type:String,
required:true
},

type:{
type:String,
enum:["stock","mutual_fund","crypto","sip","bond","other"],
required:true
},

amount:{
type:Number,
required:true
},

platform:{
type:String
},

date:{
type:Date,
default:Date.now
}

},{timestamps:true})

module.exports = mongoose.model("Investment",investmentSchema)