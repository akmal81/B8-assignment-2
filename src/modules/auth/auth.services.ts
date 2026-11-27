import config from "../../config";
import { pool } from "../../initdb/initDb";
import type { ILoginUsers, ISignupUsePayload } from "./auth.interfaces";
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken'

const signupUser = async (payload: ISignupUsePayload) => {
    const { name, email, password, role } = payload;

    const isUserExists = await pool.query(`SELECT * FROM users WHERE email = $1`, [email]);

    if (isUserExists.rows.length > 0) {

        throw new Error("User already exists");
    }

    const hashPassword = await bcrypt.hash(password, 10)

    const user = await pool.query(`INSERT INTO users(name, email, password, role)VALUES($1,$2,$3,$4) RETURNING name, email, role`, [name, email, hashPassword, role]);

    return user.rows[0];
}

const loginUser = async (payload: ILoginUsers) => {

    const { email, password } = payload;
    const isUserExist = await pool.query(`SELECT * FROM users WHERE email = $1`, [email]);


    if (isUserExist.rows.length < 0) {
        throw new Error("Please Signup first!!");
    }

    const user = isUserExist.rows[0];


    const isPasswordMatched = await bcrypt.compare(password, user.password);

    if (!isPasswordMatched) {
        throw new Error("Wrong password!!");
    }

    const jwtPayload = {
        name: user.name,
        email: user.email,
        role: user.role
    }



    const accessToken = jwt.sign(jwtPayload, config.jwtsec as string, { expiresIn: "10d" });
    delete user.password;
    return {
        accessToken: accessToken,
        user: user
    }
}


const getUsers = async()=> {
const result = await pool.query(`SELECT name, email, role FROM users RETURNING name, email, role`)

return result.rows
}

export const authServices = {
    signupUser,
    loginUser,
    getUsers
}