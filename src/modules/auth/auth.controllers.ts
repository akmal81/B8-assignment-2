import type { NextFunction, Request, Response } from "express";
import { authServices } from "./auth.services";
import { pool } from "../../initdb/initDb";
import { catchAsync } from "../../utils/catchAsync";
import sendRes from "../../utils/sendRes";
import { StatusCodes } from "http-status-codes";


const signupUser = catchAsync(
    async (req:Request, res:Response) => {
        
        const result = await authServices.signupUser(req.body);
console.log(result);
        sendRes(res,{
            statusCode:StatusCodes.OK,
            success:true,
            message:"User created successfully!!",

            data:result.rows[0]
        })
    }
)
const loginUser = catchAsync(
    async (req:Request, res:Response) => {
        
        const result = await authServices.loginUser(req.body);
console.log(result);
        sendRes(res,{
            statusCode:StatusCodes.OK,
            success:true,
            message:"User created successfully!!",

            data:result
        })
    }
)


export const authController = {
    signupUser,loginUser
}