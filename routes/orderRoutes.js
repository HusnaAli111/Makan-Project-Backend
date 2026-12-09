const router = require("express").Router()
const Order = require("../models/Order")

// create the  order
router.post("/", async (req, res) => {
  const order = await Order.create(req.body)

  res.status(201).json(order)
})

// read  all the orders
router.get("/", async (req, res) => {
  const orders = await Order.find().populate("customer").populate("business").populate("items.foodItem")

  res.json(orders)
})

// read only one order
router.get("/:id", async (req, res) => {
  const order = await Order.findById(req.params.id) .populate("customer") .populate("business") .populate("items.foodItem")

  res.json(order)
})

// update the order
router.put("/:id", async (req, res) => {
  const order = await Order.findByIdAndUpdate(req.params.id, req.body,{ new: true})

  res.json(order)
})

// dlete the order
router.delete("/:id", async (req, res) => {
  const order = await Order.findByIdAndDelete(req.params.id)


  res.json({message: "Order deleted successfully"})
})

module.exports = router
