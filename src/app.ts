import express, { type Application, type Request, type Response } from "express";
import { routerIndex } from "./router";
import { globalErrorHandler } from "./errorHandler/globalErrorHandler";


const app:Application = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.text());

app.get("/", (req:Request, res:Response)=>{
    res.status(200).json({
        success:true,
        message:"Hello world",
        data:null
    })
})


app.use("/api/v1", routerIndex);

app.use(globalErrorHandler);


export default app;