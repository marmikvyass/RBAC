import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import User from "../model/user.model.js"

export const signup = async (req, res) => {
    try {
        const { username, fullname, email, password, role } = req.body
        if (!username || !fullname || !email || !password) {
            res.status(401).send({
                message: "Enter all the fields"
            })
        }
        else {
            const user = await User.findOne({ email })
            if (user) {
                res.status(401).send({
                    message: "User already exist"
                })
            }
            else {
                const hashedPassword = await bcrypt.hash(password, 10)
                const newUser = await User({ username, fullname, email, password: hashedPassword, role })
                await newUser.save()
                res.status(201).send({
                    message: "Signed up successfully"
                })
            }
        }
    } catch (error) {
        res.status(500).send({
            message: error.message
        })
    }
}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await User.findOne({ email })
        if (!user) {
            res.status(401).send({
                message: "Invalid user credentials"
            })
        }
        else {
            const validatePassword = await bcrypt.compare(password, user.password)
            if (!validatePassword) {
                res.status(401).send({
                    message: "Invalid user credentials"
                })
            }
            else {
                const token = jwt.sign({ email: user.email, role: user.role }, process.env.JWT_SECRET_TOKEN, { expiresIn: process.env.JWT_SECRET_TOKEN_EXPIRY })
                res.status(200).send({
                    message: "Logged in successfully",
                    token
                })
            }
        }
    } catch (error) {
        res.status(500).send({
            message : error.message
        })
    }
}

export const getProfile = (req,res)=>{
    res.send({
        message : `welcome ${req.user.role}!`, userId : req.user.id 
    })
}

export const adminAction = (req,res)=>{
    res.send({
        message : "Admin only access successfull"
    })
}

export default {signup, login, getProfile, adminAction}