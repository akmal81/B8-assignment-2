import type { Response } from "express";
import type { ISendRes } from "../types";

const sendRes = <T>(res:Response,data:ISendRes<T>)=>{
    res.status(data.statusCode).json({
        success:data.success,
        message:data.message,
        data:data.data,
        error:data.error
    })
}

export default sendRes;