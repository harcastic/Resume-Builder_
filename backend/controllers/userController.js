import  User from '../models/userModel.js';
import  bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';


// GENERATE TOKEN
 
const generateToken = (userID) =>{
    return jwt.sign({id: userID}, process.env.JWT_SECRET, {expiresIn : "7d"});
}

export const registerUser = async (req, res) =>{
    try{
        // USER EXISTS or NOT
        const {name, email, password} = req.body;
        const userExists  = await User.findOne({email});
        if(userExists){
            return res.status(400).json({ message : "User already exists"});
        }
        if(!password || password.length < 8){
            return res.status(400).json({ success: false, message: "password must be altest 8 characters" });
        }

        // HASING PASSWORD
        const salt  = await bcrypt.genSalt(10);
        const hassedPasswrod = await bcrypt.hash(password , salt);

        // CREATE USER
        const user = await User.create({
            name, 
            email,
            password : hassedPasswrod
        })
        res.status(201).json({
            _id : user._id,
            name : user.name,
            email : user.email,
            token : generateToken(user._id)
        })
    }
    catch(error){
        res.status(500).json({
            message: "Server ERROR",
            error : error.message
        })
    }
}

//LOGIN FUNCTION
export const loginUser = async (req, res) =>{
    try{
        const {email, password}  = req.body
        const isUser = await User.findOne({email})
        if(!isUser){
            return res.status(401).json({message : "Invalid email or password"});
        } 
        const isMatch = await bcrypt.compare(password, isUser.password); 
        if(!isMatch){
            return res.status(401).json({message : "Invalid email or password"});
        }
        res.status(201).json({
            _id : isUser._id,
            name : isUser.name,
            email : isUser.email,
            token : generateToken(isUser._id)
        })
    }
    catch(error){
        res.status(500).json({
            message: "Server ERROR",
            error : error.message
        })
    }
}


// GETUSER PROFILE FUCNTION
export  const getUserProfile = async (req, res) =>{
    try {
        const user = await User.findById(req.user.id).select("-password");
        if(!user){
            return  res.status(404).json({message: "User not found"});
        }
        res.json(user);
    } 
    catch (error) {
        res.status(500).json({
            message: "Server ERROR",
            error : error.message
        })
    }
} 
