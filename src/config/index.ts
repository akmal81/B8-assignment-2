import dotenv from "dotenv";
import path from "path";
dotenv.config({path:path.join(process.cwd(), ".env")});


const config ={
    port:process.env.PORT,
    conn:process.env.DATABASE_URL,
    jwtsec:process.env.JWT_SECRET,
    jwtExpIn:process.env.JWT_EXPIRES_IN!,

}

export default config;