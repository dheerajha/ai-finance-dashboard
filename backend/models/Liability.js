const mongoose = require("mongoose")

const liabilitySchema = new mongoose.Schema({

user:{
type:mongoose.Schema.Types.ObjectId,
ref:"User"
},

name:{
type:String,
required:true
},

amount:{
type:Number,
required:true
},

date:{
type:Date,
default:Date.now
}

})

module.exports = mongoose.model("Liability",liabilitySchema)