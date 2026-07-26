const authMiddleware = (req, res, next) => {
    let token = req.headers.authorization;

    if (token) {
        token = token.split(" ")[1];
    } else {
        res.status(401).json({ error: "Token gonderilmelidi" })
    }

    if (token == "nesetokene") {
        next()
    } else {
        // throw new Error("Unauthorized")
        res.status(401).json({ error: "Unauthorized" })
    }
}

module.exports = authMiddleware;