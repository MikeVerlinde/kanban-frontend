'use client'

import { DndContext, DragEndEvent } from "@dnd-kit/core"
import { Lane } from "../molecules/lane.component"
import { Card } from "../molecules/card.component"
import { Lane as TLane } from "@/src/dto/lane.dto"
import styles from './board.module.css'
import { Ticket } from "@/src/dto/ticket.dto"
import { updateTicketAction } from "@/src/action/updateTicket.action"
import { useBoardGateway } from "@/src/hooks/useBoardGateway"

export const Board = ({
    lanesFromServer,
    ticketsFromServer,
}: {
    lanesFromServer: TLane[],
    ticketsFromServer: Ticket[],
}) => {

    const {
        tickets,
        lanes
    } = useBoardGateway(ticketsFromServer, lanesFromServer)

    const handleDragEnd = async (event: DragEndEvent) => {
        const { active, over } = event
        if (!over) return

        const ticketId: string = active.id.toString()
        const laneId: string = over.id.toString()

        await updateTicketAction(ticketId, laneId) 
    }

    return (
        <DndContext onDragEnd={handleDragEnd}>
            <div id={styles.board}>
                {
                    lanes.map(lane => {
                        return (
                            <Lane lane={lane} key={lane.id}>
                                {
                                    tickets.filter(t => t.laneId === lane.id).map(t => <Card ticket={t} key={t.id}/>)
                                }
                            </Lane>
                        )
                    })
                }
            </div>
        </DndContext>
    )
}