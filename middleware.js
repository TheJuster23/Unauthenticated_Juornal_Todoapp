function authMiddleware(req, res, next) {
    const token = req.headers.token;
        if(!token){
            res.status(403).json({message: "ur not logged in"});
        }
        const decoded = jwt.verify(token, "thejus123");
        const username = decoded.username;
    
        if(!username){
            res.status(403).json({message: "Invalid token"});
            return
        }

        req.username = username;
        next();
    }

module.exports = authMiddleware;