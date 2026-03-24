import express from 'express'
import {getUserProfile, loginUser, registerUser} from '../controllers/userController.js'
import { protect }from '../middlewares/authMiddleware.js'

const userRoutes = express.Router();

userRoutes.post("/register" , registerUser); 
userRoutes.post("/login", loginUser); 

//protect route as  token is required
userRoutes.get("/profile" , protect , getUserProfile);

export default userRoutes;