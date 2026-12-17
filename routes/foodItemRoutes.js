const router = require("express").Router();
const FoodItem = require("../models/FoodItem");
const isApproved = require("../middleware/isApproved")
const verifyToken = require("../middleware/verifyToken")
const Business = require("../models/Business")

// createe the food item
router.post("/", isApproved, async (req, res) => {

  const foodItem = await FoodItem.create({...req.body,business: req.body.business})

  res.status(201).json(foodItem)
})

// read all the food items
router.get("/",isApproved, async (req, res) => {
  const foodItems = await FoodItem.find().populate("business").populate("category")

  res.json(foodItems)
})

// read only one food item
router.get("/:id",isApproved, async (req, res) => {
  const foodItem = await FoodItem.findById(req.params.id) .populate("business") .populate("category")

  res.json(foodItem)
})

// update the food item
router.put("/:id",isApproved, async (req, res) => {
  const foodItem = await FoodItem.findByIdAndUpdate(req.params.id,req.body,{ new: true})


  res.json(foodItem)
})

// delete the food item
router.delete("/:id",isApproved, async (req, res) => {
  const foodItem = await FoodItem.findByIdAndDelete(req.params.id)

  res.json({message: "Food item deleted successfully" })
})

module.exports = router
