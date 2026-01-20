'use server'

import { cookies } from "next/headers"
import { api, ApiResponse } from "../utils/api.util"
import { revalidateTag } from "next/cache"

export async function createTicketAction(prevState: any, formData: FormData) {

    let data: Record<string, any> = Object.fromEntries(formData)
    data['laneId'] = Number(data['laneId']) 
    data['assigneeUserId'] = data['assigneeUserId'] ? Number(data['assigneeUserId']) : null

    const res: ApiResponse = await api.post('/tickets', {
        body: data,
        cookieStore: cookies()
    })

    if (!res.ok) {
        return {
            error: "Aanmaken van ticket niet gelukt"
        }
    }

    revalidateTag('tickets', 'max')

    return {
        isSuccess: true
    }
}