const mongoose = require("mongoose")

const userSchema = new mongoose.Schema(
{
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },

    monthlyIncome: {
        type: Number,
        default: 0
    },

    riskProfile: {
        type: String,
        enum: ["low", "medium", "high"],
        default: "medium"
    },

    investmentGoal: {
        type: String
    }
},
{
    timestamps: true
}
)

module.exports = mongoose.model("User", userSchema)