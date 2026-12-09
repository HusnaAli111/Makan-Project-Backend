const router = require("express").Router();
const FoodItem = require("../models/FoodItem");

// createe the food item
router.post("/", async (req, res) => {
  const foodItem = await FoodItem.create(req.body)
  res.status(201).json(foodItem)
})

// read all the food items
router.get("/", async (req, res) => {
  const foodItems = await FoodItem.find().populate("business").populate("category")

  res.json(foodItems)
})

// read only one food item
router.get("/:id", async (req, res) => {
  const foodItem = await FoodItem.findById(req.params.id) .populate("business") .populate("category")

  res.json(foodItem)
})

// update the food item
router.put("/:id", async (req, res) => {
  const foodItem = await FoodItem.findByIdAndUpdate(req.params.id,req.body,{ new: true})


  res.json(foodItem)
})

// delete the food item
router.delete("/:id", async (req, res) => {
  const foodItem = await FoodItem.findByIdAndDelete(req.params.id)

  res.json({message: "Food item deleted successfully" })
})

module.exports = router
