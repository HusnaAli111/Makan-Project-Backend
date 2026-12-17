
const jwt = require("jsonwebtoken");
const Business = require("../models/Business");

async function isApproved(req, res, next) {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "Please sign in first."
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;

    if (req.user.role !== "seller") {
      return res.status(403).json({
        message: "Only sellers are allowed."
      });
    }

    const business = await Business.findOne({
      owner: req.user._id
    });

    if (!business || !business.isApproved) {
      return res.status(403).json({
        message: "Your business has not been approved yet."
      });
    }

    req.business = business;
    next();

  } catch (err) {
    res.status(401).json({
      message: "Invalid token."
    });
  }
}

module.exports = isApproved;
