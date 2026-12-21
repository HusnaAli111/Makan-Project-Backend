const router = require("express").Router()
const Order = require("../models/Order")
const verifyToken = require("../middleware/verifyToken")
const Business = require("../models/Business")

// create the  order
router.post("/", verifyToken, async (req, res) => {

    const order = await Order.create({...req.body,customer: req.user._id})
    console.log("SAVED ORDER:", order)

    res.status(201).json(order)
})


// read all orders belonging to the logged-in user
router.get("/", verifyToken, async (req, res) => {
  let orders
  if (req.user.role === "customer") {
    orders = await Order.find({ customer: req.user._id })
  } else if (req.user.role === "seller") {
    const business = await Business.findOne({ owner: req.user._id })

    orders = await Order.find({ business: business._id }).populate("customer", "name")
  } 
  res.json(orders)
})

// read only one order
router.get("/:id", verifyToken, async (req, res) => {
  const order = await Order.findById(req.params.id)
  if (!order) {
    return res.status(404).json({ message: "Order not found" })
  }

  res.json(order)
})

// update the order
router.put("/:id", verifyToken, async (req, res) => {
  if (req.user.role !== "seller") {
    return res.status(403).json({ message: "Only sellers can update the orders!"})
  }
  const business = await Business.findOne({owner: req.user._id})
  const order = await Order.findOneAndUpdate({_id: req.params.id,business: business._id},{ status: req.body.status },{ new: true })

  res.json(order)
})

// dlete the order
router.delete("/:id", verifyToken, async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Only the admin can delete this order!" })
  }
  const order = await Order.findByIdAndDelete(req.params.id)
  res.json({ message: "Order deleted successfully" })
})

module.exports = router
