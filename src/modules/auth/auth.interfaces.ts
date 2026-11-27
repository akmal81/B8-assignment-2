import type { UserRole } from "../../types";

export interface ISignupUsePayload{
    name:string;
    email:string;
    password:string;
    role?:UserRole;
}

export interface ILoginUsers{
    email:string,
    password:string
}