export type Ticket = {
    id: number,
    title: string,
    description: string,
    createdAt: string,
    priority: TicketPriority,
    laneId: number,
    assigneeUserId?: number,
    assignee?: {
        username: string
    }
}

export enum TicketPriority {
    LOWEST,
    LOW,
    MEDIUM,
    HIGH,
    HIGHEST,
}

export const ticketPriorityNames: string[] = Object.keys(TicketPriority)
    .filter((key) => isNaN(Number(key))) as (keyof typeof TicketPriority)[]