import type { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";


export const globalErrorHandler = (
    error: any,
    req: Request,
    res: Response,
    next: NextFunction,
) => {

    const statusCode = error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR;
    const message = error.message || "Internal Server Error";

    return res.status(statusCode).json(
        {
            success: false,
            message: message,
            errors: error
        }
    )
}