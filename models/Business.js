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
    businessType: {
      type: String
    },
    address: {
      tyep: String
    },
    location: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point"
      },
    },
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
    },
    //did the seller finish their information- cuase the admin enters the main info then the bussiness complete it
    profileCompleted: {
      type: Boolean,
      default: false
    },
    // did the admin approve it-after completeing the information from the seller did the admin approve it
    isApproved: {
      type: Boolean,
      default: false
    },
    // is the business enabled on the website
    isActive: {
      type: Boolean,
      default: true
    }

  }, { timestamps: true },)

const Business = mongoose.model("Business", businessSchema)
// it creates location index which helps the customer to find the near cafe or....
businessSchema.index({ location: "w" })

module.exports = Business;
