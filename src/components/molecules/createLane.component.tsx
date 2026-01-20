'use client'

import { useActionState, useEffect, useState } from "react"
import { Button } from "../atoms/button.component"
import { Modal } from "./modal.component"
import { Text } from "../atoms/text.component"
import { Input } from "../atoms/input.component"
import { createLaneAction } from "@/src/action/createLane.action"

export const CreateLane = () => {

    const [isOpen, setIsOpen] = useState<boolean>(false)
    const [state, formAction] = useActionState(createLaneAction, null)

    useEffect(() => {
        if (state?.isSuccess) {
            setIsOpen(false)
        }
    }, [state?.isSuccess])

    return (
        <>
            <Button
                color="secondary"
                onClick={() => setIsOpen(true)}
            >Kolom aanmaken</Button>

            <Modal isOpen={isOpen} setIsOpen={setIsOpen}>
                <form 
                    action={formAction}
                    className="grid gap-[10px] w-[300px]"
                >
                    <Text type="title">Kolom aanmaken</Text>
                    <Input
                        id="name"
                        name="name"
                        label="Naam"
                    />
                    <Button color="primary" type="submit">Aanmaken</Button>
                    {
                        state?.error && <Text type="error">{state?.error}</Text>
                    }
                </form>
            </Modal>
        </>
    )
}