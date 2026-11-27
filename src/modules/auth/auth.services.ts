import config from "../../config";
import { pool } from "../../initdb/initDb";
import type { ILoginUsers, ISignupUsePayload } from "./auth.interfaces";
import bcrypt from "bcrypt";
import jwt, { type SignOptions } from 'jsonwebtoken'
import { authRepository } from "./auth.repository";
import { AppError } from "../../errorHandler/appErrorHandler";
import { StatusCodes } from "http-status-codes";

const signupUser = async (payload: ISignupUsePayload) => {

    const { name, email, password, role } = payload;

    const isUserExists = await authRepository.findUserByEmail(email);

    if (isUserExists) {

         throw new AppError(StatusCodes.CONFLICT, "Email already registered");
    }

    const hashPassword = await bcrypt.hash(password, 10)

    const data = { name, email, hashPassword, ...(role !== undefined && { role }) }

    const newUser = await authRepository.createUser(data)

    return newUser
}




const loginUser = async (payload: ILoginUsers) => {

    const { email, password } = payload;
    const isUserExist = await authRepository.findUserByEmail(email);


    if (!isUserExist) { ///
        throw new AppError(StatusCodes.CONFLICT, "Email already registered");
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

    const accessToken = jwt.sign(
        jwtPayload, 
        config.jwtsec as string, 
        {expiresIn:"7d"});


    delete user.password;
    return {
        accessToken: accessToken,
        user: user
    }
}


const getUsers = async () => {
    const result = await pool.query(`SELECT name, email, role FROM users RETURNING name, email, role`)

    return result.rows
}

export const authServices = {
    signupUser,
    loginUser,
    getUsers
}