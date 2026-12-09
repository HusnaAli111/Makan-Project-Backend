const router = require("express").Router();
const Category = require("../models/Category");

// create the category
router.post("/", async (req, res) => {
  const category = await Category.create(req.body)

  res.status(201).json(category)
})

// read all categories
router.get("/", async (req, res) => {
  const categories = await Category.find()
  res.json(categories)
})

// read only one category
router.get("/:id", async (req, res) => {
  const category = await Category.findById(req.params.id)


  res.json(category)
})

// update the category
router.put("/:id", async (req, res) => {
  const category = await Category.findByIdAndUpdate( req.params.id, req.body, { new: true})


  res.json(category)
})

// delete the category
router.delete("/:id", async (req, res) => {
  const category = await Category.findByIdAndDelete(req.params.id)

  res.json({message: "Category deleted successfully"})
})

module.exports = router
