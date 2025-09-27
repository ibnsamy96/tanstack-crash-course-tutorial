import { createServerFn } from "@tanstack/react-start";
import { User } from "../types/user";

export const getUsers = createServerFn({ method: 'GET' }).handler(async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/users')
    const users: User[] = await response.json()
    // console.log(users)
    return users
})