const jwt = require('jsonwebtoken');

const jwtMiddleware = (req, res, next) => {
    console.log("Inside jwt middleware");
    console.log(req.headers);

    // check header exists
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json("Authorization failed, token missing");
    }

    // extract token
    const token = authHeader.startsWith("Bearer ")
        ? authHeader.split(" ")[1]
        : null;

    if (!token) {
        return res.status(401).json("Authorization failed, invalid token format");
    }

    try {
        const jwtResponse = jwt.verify(token, process.env.JWT_PASSWORD);
        req.userId = jwtResponse.userId;
        next();
    } catch (err) {
        return res.status(401).json("Authorization failed!...Please login");
    }
};

module.exports = jwtMiddleware;
