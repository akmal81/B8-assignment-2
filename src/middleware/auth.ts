import type { NextFunction, Request, Response } from "express";
import type { UserRole } from "../types";
import sendRes from "../utils/sendRes";
import { StatusCodes } from "http-status-codes";
import jwt, { type JwtPayload } from 'jsonwebtoken';
import config from "../config";
import { pool } from "../initdb/initDb";

const auth = (...roles: UserRole[]) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {

            const token = req.headers.authorization;
            if (!token) {
                sendRes(res, {
                    statusCode: StatusCodes.UNAUTHORIZED,
                    success: false,
                    message: "Unauthorized!!"
                })
            }

            const decodedtoken = jwt.verify(token as string, config.jwtsec as string) as JwtPayload;

            console.log(decodedtoken);

            const  userinfo = await pool.query(`
                SELECT * FROM user WHERE email = $1
                `, [])


        } catch (error) {
            sendRes(res, {
                statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
                success: false,
                message: "Something went worng"
            })
        }
    }
}