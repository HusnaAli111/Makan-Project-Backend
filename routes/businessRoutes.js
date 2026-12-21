const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken")
const verifyToken = require('../middleware/verifyToken')
const isAdmin = require("../middleware/verify-admin")

const Business = require("../models/Business");

// create the business
router.post("/", verifyToken, async (req, res) => {

    req.body.owner = req.user._id
    const business = await Business.create(req.body)
    res.status(201).json(business)
})
// get the specif bussiness
router.get("/my-business", verifyToken, async (req, res) => {
    const business = await Business.findOne({ owner: req.user._id })

    res.json(business)
})
// read all the businesses
router.get("/", async (req, res) => {
    const businesses = await Business.find({isApproved: true,isActive: true })

    res.json(businesses)
})
// get all businesses - for admin
router.get("/admin/all", isAdmin, async (req, res) => {
    const businesses = await Business.find()
    res.json(businesses)
})
// approve business - for admin 
router.put("/approve/:id", isAdmin, async (req, res) => {

    const business = await Business.findByIdAndUpdate(req.params.id,{ isApproved: true })

    res.json({message: "Business approved successfully",business})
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
router.delete("/:id",isAdmin, async (req, res) => {
    const business = await Business.findByIdAndDelete(req.params.id)

    res.json({ message: "Business deleted successfully" })
})

module.exports = router;
