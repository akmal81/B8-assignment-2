import type { Request, Response } from "express";
import { authServices } from "./auth.services";
import { catchAsync } from "../../utils/catchAsync";
import sendRes from "../../utils/sendRes";
import { StatusCodes } from "http-status-codes";


const signupUser = catchAsync(
    async (req:Request, res:Response) => {
        const result = await authServices.signupUser(req.body);
        sendRes(res,{
            statusCode:StatusCodes.CREATED,
            success:true,
            message:"User created successfully!!",
            data:result
        })
    }
)


const loginUser = catchAsync(
    async (req:Request, res:Response) => {
        
        const result = await authServices.loginUser(req.body);

        sendRes(res,{
            statusCode:StatusCodes.OK,
            success:true,
            message:"User registered successfully",

            data:result
        })
    }
)


export const authController = {
    signupUser,loginUser
}