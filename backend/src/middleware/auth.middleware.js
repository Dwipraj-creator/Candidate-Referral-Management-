const jwt = require("jsonwebtoken")

const auth = (req, res , next )=> {
    const authHeader = req.headers["authorization"]; 
    const token = authHeader && authHeader.split(" ")[1];

    if(!token){
        return res.status(401).json({msg:"Access denied, NO token provied"})
    }

    try {
        const decoded = jwt.verify(token,process.env.JWT_KEY);
        req.user = decoded // attach payload to req.user (id, email,role)
        next()
    } catch (error) {
        return res.status(403).json({msg: "Invalid or expired token "})
    }
}

module.exports = auth ; 