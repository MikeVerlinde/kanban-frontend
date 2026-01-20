'use client'

import { useState } from "react"
import { Ticket } from "../dto/ticket.dto"
import { io } from "socket.io-client"
import { Lane } from "../dto/lane.dto"

export const useBoardGateway = (
    ticketsFromServer: Ticket[],
    lanesFromServer: Lane[],
) => {

    const [tickets, setTickets] = useState<Ticket[]>(ticketsFromServer)
    const [lanes, setLanes] = useState<Lane[]>(lanesFromServer)
    const socket = io('http://localhost:4000/ws', { withCredentials: true })

    // Ticket created
    socket.on('ticketCreated', (ticket: Ticket) => {
        setTickets(prev => {
            if (prev.some(t => t.id === ticket.id)) return prev
            return [...prev, ticket]
        })
    })

    // Ticket updated
    socket.on('ticketUpdated', (ticket: Ticket) => {
        setTickets(prev => {
            return prev.map(t => t.id === ticket.id ? ticket : t)
        })
    })


    // Lane created
    socket.on('laneCreated', (lane: Lane) => {
        setLanes(prev => {
            if (prev.some(l => l.id === lane.id)) return prev
            return [...prev, lane]
        })
    })

    return {
        tickets,
        lanes
    }
}