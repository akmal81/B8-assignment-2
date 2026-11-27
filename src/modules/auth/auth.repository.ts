import { pool } from "../../initdb/initDb";
import type { ISignupUsePayload, ISignupUsePayloadHash } from "./auth.interfaces";

const findUserByEmail = async (email: string) => {

    const query = `SELECT * FROM users WHERE email = $1`

    const result = await pool.query(query, [email])

    console.log(result.rows);
    return result.rows[0] || null
}

const createUser = async (payload: ISignupUsePayloadHash) => {
    const { name, email, hashPassword, role } = payload
    const query = `INSERT INTO users(name, email, password, role)VALUES($1,$2,$3,$4) RETURNING id, name, email, role, created_at, updated_at`
    const result = await pool.query(query,[name, email, hashPassword, role]);
    return result.rows[0]

}

export const authRepository = {
    findUserByEmail,
    createUser
}