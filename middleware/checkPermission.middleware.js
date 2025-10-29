import { rolePermissions } from "../permission.js";

const authorizePermission = (action)=>{
    return (req,res,next)=>{
        const userRole = req.user.role

        if(!rolePermissions[userRole]){
            return res.status(403).send({
                message : "Invalid role to access this"
            })
        }
        else{
            const allowedAction = rolePermissions[userRole]
            if(!allowedAction.includes(action)){
                return res.status(403).send({
                    message : "Permission denied"
                })
            }
            next()
        }
    }
}

export default authorizePermission