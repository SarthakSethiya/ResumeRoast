const express= require("express")
const authController= require("../controllers/auth.controller")
const tokenBlacklistModel= require("../models/blacklist.model")
const authRouter= express.Router()
const authMiddleware= require("../middlewares/auth.middleware")

/**
 * @route POST/api
 * @description Register a new new user
 */
authRouter.post("/register", authController.registerUserController)

/**
 * @route POST/api/auth/login
 * @description login user with email and password
 * @access Public
 */
authRouter.post("/login", authController.loginUserController)

/**
 * @route GET/api/auth/logout
 * @description clear token from user cookie and add token in the blacklist
 * @access Public
 */
authRouter.get("/logout", authController.logoutUserController)

/**
 * @route GET/api/auth/get-me
 * @description get the current logged-in user details
 * @access Private
 */    
authRouter.get("/get-me", authMiddleware.authUser, authController.getMeController )                     

module.exports= authRouter


//Token blacklisting? (generally reddis is used, but we will be implementing on mongoDB)                 