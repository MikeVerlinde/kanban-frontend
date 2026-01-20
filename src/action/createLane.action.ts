'use server'

import { cookies } from "next/headers"
import { api, ApiResponse } from "../utils/api.util"
import { revalidateTag } from "next/cache"

export async function createLaneAction(prevState: any, formData: FormData) {

    const res: ApiResponse = await api.post('/lanes', {
        body: Object.fromEntries(formData),
        cookieStore: cookies()
    })
    if (!res.ok) {
        return {
            error: "Aanmaken van kolom niet gelukt"
        }
    }

    revalidateTag('lanes', 'max')

    return {
        isSuccess: true
    }
}