import { api } from "@/src/utils/api.util"
import { cookies } from "next/headers"

export const getUsers = async () => {

    const res = await api.get('/users', {
        cookieStore: cookies(),
        next: {
            tags: ['users']
        }
    })

    return res.data?.users
}