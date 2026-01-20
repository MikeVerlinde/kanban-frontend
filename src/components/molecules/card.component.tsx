'use client'

import { Task } from "@/src/dto/task.dto"
import { useDraggable } from "@dnd-kit/core"

export const Card = ({
    task
}: {
    task: Task
}) => {

    const { transform, setNodeRef, listeners, attributes } = useDraggable({
        id: task.id
    })
    
    const style = transform
        ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
        : undefined;

    let className = "px-[14px] py-[18px] bg-layer-2 rounded-[5px] will-change-transform hover:cursor-grab active:cursor-grabbing"

    return (
        <div
            className={className}
            style={style}
            ref={setNodeRef}
            {...listeners}
            {...attributes}
        >
            Card
        </div>
    )
}