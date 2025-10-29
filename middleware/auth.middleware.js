import jwt from "jsonwebtoken"

export const verifyToken = async(req,res,next)=>{
    let token = req.headers.authorization
    if(!token){
        return res.status(401).send({
            message : "No token provided"
        })
    }
    if (token.startsWith("Bearer ")) {
    token = token.split(" ")[1];
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_TOKEN)
        req.user = decoded
        next()
    } catch (error) {
        return res.status(404).send({
            message : "Invalid token or authorization"
        })
    }
}

export const authorizationRoles = (...role)=>{
    return(req,res,next)=>{
        if(!role.includes(req.user.role)){
            return res.status(404).json({
                message : "Access denied,  Authorization needed"
            })
        }
        next()
    }
}

export default {verifyToken, authorizationRoles}