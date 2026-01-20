'use server'

import { cookies } from "next/headers"
import { api, ApiResponse } from "../utils/api.util"
import { revalidateTag } from "next/cache"

export async function updateTicketAction(ticketId: string, laneId: string) {

    const res: ApiResponse = await api.patch(`/tickets/${ticketId}`, {
        body: {
            laneId: Number(laneId)
        },
        cookieStore: cookies()
    })

    if (!res.ok) {
        return {
            error: "Updaten van ticket niet gelukt"
        }
    }

    revalidateTag('tickets', 'max')

    return {
        isSuccess: true
    }
}