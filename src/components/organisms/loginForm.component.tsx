'use client'

import { loginAction } from "@/src/action/login.action"
import { Input } from "../atoms/input.component"
import { useActionState } from "react"
import { Text } from "../atoms/text.component"
import { Button } from "../atoms/button.component"

export const LoginForm = () => {

    const [state, formAction] = useActionState(loginAction, null)

    return (
        <form 
            action={formAction}
            className="grid gap-y-[10px] bg-black px-[50px] py-[40px] max-w-[450px] m-auto rounded-[20px]"
        >
            <Text type="title">Login</Text>
            <Input
                id="username"
                name="username"
                label="Gebruikersnaam"
                required
            />
            <Input
                id="password"
                name="password"
                label="Wachtwoord"
                type="password"
                required
            />
            {
                state?.error && <Text type="error">{state?.error}</Text>
            }
            <Button 
                type="submit"
                color="primary"
            >Inloggen</Button>
        </form> 
    )
}