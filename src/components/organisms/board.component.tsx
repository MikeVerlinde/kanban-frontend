'use client'

import { DndContext } from "@dnd-kit/core"
import { Lane } from "../molecules/lane.component"
import { Card } from "../molecules/card.component"
import { useState } from "react"
import { Lane as TLane } from "@/src/dto/lane.dto"
import styles from './board.module.css'

export const Board = ({
    lanes
}: {
    lanes: TLane[]
}) => {

    const card = <Card task={{ id: '1' }}/>
    const [parentName, setParentName] = useState<string | null>(null)

    const handleDragEnd = (event: any) => {
        const { over } = event
        setParentName(over ? over.id : null)
    }

    return (
        <DndContext onDragEnd={handleDragEnd}>
            <div id={styles.board}>
                {
                    lanes.map(lane => {
                        return (
                            <Lane lane={lane}>

                            </Lane>
                        )
                    })
                }
                {/* <Lane lane={{ name: 'Ready' }}>
                    {
                        parentName === 'Ready' ? card : undefined
                    }
                </Lane>
                <Lane lane={{ name: 'In progress' }}>
                    {parentName === 'In progress' ? card : undefined}
                </Lane> */}
                {/* {!parentName ? card : undefined} */}
            </div>
        </DndContext>
    )
}