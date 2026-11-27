import type { NextFunction, Request, RequestHandler, Response } from "express";
import sendRes from "./sendRes";
import { StatusCodes } from "http-status-codes";

export const catchAsync = (fn: RequestHandler) => {
    return async (req: Request, res: Response, next: NextFunction) => {

        try {

            await fn(req, res, next)

        } catch (error: any) {

            sendRes(res, {
                statusCode: StatusCodes.CONFLICT,
                success: false,
                message: error.message,
                error: error
            })

        }

    }
} 