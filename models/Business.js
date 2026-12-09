const mongoose = require("mongoose");

const businessSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true
        },
    description: {
      type: String,
      required: true
    },
    businessType:{
        type:String
    },
    address:{
        tyep:String
    },
    location: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point"
      },},
    image: {
      type: String
    },

    openingHours: {
      type: String
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    }
    
  },{ timestamps: true },);

const Business = mongoose.model("Business", businessSchema);

module.exports = Business;
