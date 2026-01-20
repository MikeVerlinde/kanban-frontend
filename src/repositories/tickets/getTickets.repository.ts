import { api } from "@/src/utils/api.util"
import { cookies } from "next/headers"

export const getTickets = async () => {

    const res = await api.get('/tickets', {
        cookieStore: cookies(),
        next: {
            tags: ['tickets']
        }
    })

    return res.data?.tickets
}