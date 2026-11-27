import type { UserRole } from "../../types";


export interface ISignupUsePayload{
    name:string;
    email:string;
    password:string;
    role?:UserRole | undefined;
}
export interface ISignupUsePayloadHash{
    name:string;
    email:string;
    hashPassword:string;
    role?:UserRole | undefined;
}
export interface ILoginUsers{
    email:string,
    password:string
}