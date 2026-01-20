'use client'

import { Lane as TLane } from "@/src/dto/lane.dto"
import { useDroppable } from "@dnd-kit/core"
import { ReactNode } from "react"
import { Text } from "../atoms/text.component"

export const Lane = ({
    lane,
    children
}: {
    lane: TLane,
    children?: ReactNode
}) => {

    const {isOver, setNodeRef} = useDroppable({
        id: lane.name
    })

    let className="bg-black rounded-[10px] h-[400px]"
    if (isOver) className += " bg-orange"

    return (
        <div
            ref={setNodeRef}
            className={className}
        >
            <div
                className="py-[14px] px-[22px]"
            >
                <Text type="label">{lane.name}</Text>
            </div>
            {children}
        </div>
    )
}