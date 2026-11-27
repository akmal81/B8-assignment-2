import { UserRole } from "../constant/const.userRole";

export type UserRole = typeof UserRole[keyof typeof UserRole]