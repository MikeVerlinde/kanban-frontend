import { api } from "@/src/utils/api.util"
import { cookies } from "next/headers"

export const getLanes = async () => {

    const res = await api.get('/lanes', {
        cookieStore: cookies(),
        next: {
            tags: ['lanes']
        }
    })

    return res.data?.lanes
}