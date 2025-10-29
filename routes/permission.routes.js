import express from "express"
import { verifyToken } from "../middleware/auth.middleware.js"
import authorizePermission from "../middleware/checkPermission.middleware.js"

const router = express.Router()

router.post("/create", verifyToken, authorizePermission("create"), (req,res)=>{
    res.send({
        message : "Resource created successfully"
    })
})

router.get("/read", verifyToken, authorizePermission("read"), (req,res)=>{
    res.send({
        message  :"reading data"
    })
})

router.put("/update", verifyToken, authorizePermission("update"), (req,res)=>{
    res.send({
        message : "Update successfully"
    })
})
router.delete("/delete", verifyToken, authorizePermission("delete"), (req,res)=>{
    res.send({
        message : "Deleted successfully"
    })
})

export default router