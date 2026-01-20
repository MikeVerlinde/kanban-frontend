'use client'

import { createTicketAction } from "@/src/action/createTicket.action"
import { useActionState, useEffect, useState } from "react"
import { Button } from "../atoms/button.component"
import { Modal } from "./modal.component"
import { Text } from "../atoms/text.component"
import { Input } from "../atoms/input.component"
import { Dropdown } from "../atoms/dropdown.component"
import { Lane } from "@/src/dto/lane.dto"
import { User } from "@/src/dto/user.dto"
import { ticketPriorityNames } from "@/src/dto/ticket.dto"

export const CreateTicket = ({
    lanes,
    users
}: {
    lanes: Lane[],
    users: User[]
}) => {

    const [isOpen, setIsOpen] = useState<boolean>(false)
    const [state, formAction] = useActionState(createTicketAction, null)

    useEffect(() => {
        if (state?.isSuccess) {
            setIsOpen(false)
        }
    }, [state?.isSuccess])

    return (
        <>
            <Button
                color="primary"
                onClick={() => setIsOpen(true)}
            >Ticket aanmaken</Button>

            <Modal isOpen={isOpen} setIsOpen={setIsOpen}>
                <form
                    action={formAction}
                    className="grid gap-[10px] w-[300px]"
                >
                    <Text type="title">Ticket aanmaken</Text>
                    <Input
                        id="title"
                        name="title"
                        label="Titel"
                    />
                    <Input
                        id="description"
                        name="description"
                        label="Beschrijving"
                    />
                    <Dropdown
                        id="priority"
                        name="priority"
                        label="Prioriteit"
                        required
                        options={ticketPriorityNames.map(n => ({ value: n, label: n.toLocaleLowerCase() }))}
                    />
                    <Dropdown
                        id="laneId"
                        name="laneId"
                        label="Kolom"
                        required
                        options={lanes.map(l => ({ value: l.id, label: l.name }))}
                    />
                    <Dropdown
                        id="assigneeUserId"
                        name="assigneeUserId"
                        label="Toekennen aan"
                        options={users.map(u => ({ value: u.id, label: u.username }))}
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