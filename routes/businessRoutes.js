const express = require("express");
const router = express.Router();

const Business = require("../models/Business");

// create the business
router.post("/", async (req, res) => {

    const business = await Business.create(req.body)
    res.status(201).json(business)
})

// read all the businesses
router.get("/", async (req, res) => {
  
    const businesses = await Business.find()
    res.json(businesses)
})

// read only one business
router.get("/:id", async (req, res) => {
    const business = await Business.findById(req.params.id)
    res.json(business)
})

// update the business
router.put("/:id", async (req, res) => {

    const business = await Business.findByIdAndUpdate(req.params.id,req.body,{ new: true })
    res.json(business)
})

// // delete the business
router.delete("/:id", async (req, res) => {
    const business = await Business.findByIdAndDelete(req.params.id)

    res.json({ message: "Business deleted successfully" })
})

module.exports = router;
