
const jwt = require("jsonwebtoken");

function isAdmin(req, res, next) {
    try {
        const token = req.headers.authorization?.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                message: "Please sign in first."
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;

        if (req.user.role === "admin") {
            next();
        } else {
            return res.status(403).json({
                message: "Only admins can perform this action."
            });
        }

    } catch (err) {
        res.status(401).json({
            message: "Invalid token."
        });
    }
}

module.exports = isAdmin;
