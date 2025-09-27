import { createServerFn } from "@tanstack/react-start";
import { notFound } from '@tanstack/react-router'

import { User } from '../types/user'
import { Post } from '../types/post'


export const getFullUser = createServerFn({ 'method': "GET" }).inputValidator((data: { userId: string }) => data).handler(async ({ data }) => {

    try {



        const { userId } = data

        console.log(userId)

        const responses = await Promise.all([
            fetch('https://jsonplaceholder.typicode.com/users/' + userId),
            fetch('https://jsonplaceholder.typicode.com/users/' + userId + '/posts'),
        ])

        if (!responses[0].ok) {
            // throw notFound()
            throw new Error("Couldn't fetch the user")
        }
        if (!responses[1].ok) {
            // throw notFound()
            throw new Error("Couldn't fetch the user posts")
        }


        const [user, userPosts]: [User, Post[]] = await Promise.all([
            responses[0].json(),
            responses[1].json(),
        ])


        // console.log(user, userPosts)

        if (!user?.id) {
            // this handles having no user in the db
            // throw notFound()
            throw new Error("User not found hahaha")
        }

        return {
            ...user,
            userPosts
        }

    } catch (error: any) {
        return {
            message: error?.message || 'Unknown error',
            function: getFullUser
        }
    }
})