'use client'

import { Ticket } from "@/src/dto/ticket.dto"
import { useDraggable } from "@dnd-kit/core"
import { Text } from "../atoms/text.component"
import { Priority } from "../atoms/priority.component"
import styles from './card.module.css'
import { useState } from "react"
import { Modal } from "./modal.component"

export const Card = ({
    ticket
}: {
    ticket: Ticket
}) => {

    const [isOpen, setIsOpen] = useState<boolean>(false)

    const { transform, setNodeRef, listeners, attributes } = useDraggable({
        id: ticket.id
    })
    
    const style = transform
        ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0) scale(1.1)` }
        : undefined;

    let className = `${styles.card} ${transform && "z-99999"} px-[18px] py-[16px] bg-layer-2 min-h-[140px] rounded-[5px] will-change-transform hover:cursor-grab active:cursor-grabbing`

    return (
        <>
            <div
                className={className}
                style={style}
                ref={setNodeRef}
                {...listeners}
                {...attributes}
            >
                <span id={styles.title}>
                    <Text type="body">{ticket.title}</Text>
                </span>
                <span id={styles.description}>
                    <Text type="label">{ticket.description}</Text>
                </span>
                <span id={styles.assignee}>
                    <Text type="label">{ticket.assignee?.username}</Text>
                </span>
                <span id={styles.priority}>
                    <Priority priority={ticket.priority}/>
                </span>
            </div>

            <Modal isOpen={isOpen} setIsOpen={setIsOpen}>
                <p>Ticket</p>
            </Modal>
        </>
    )
}