'use client'

import { Lane as TLane } from "@/src/dto/lane.dto"
import { useDroppable } from "@dnd-kit/core"
import { ReactNode } from "react"
import { Text } from "../atoms/text.component"
import styles from './lane.module.css'

export const Lane = ({
    lane,
    children
}: {
    lane: TLane,
    children?: ReactNode
}) => {

    const {isOver, setNodeRef} = useDroppable({
        id: lane.id
    })

    let className="bg-black rounded-[10px] min-h-[183px] p-[4px]"
    if (isOver) className += " border border-dashed border-orange"

    return (
        <div
            ref={setNodeRef}
            className={className}
        >
            <div
                className="py-[10px] px-[18px]"
            >
                <Text type="label">{lane.name}</Text>
            </div>
            <div className={styles.ticketContainer}>
                {children}
            </div>
        </div>
    )
}