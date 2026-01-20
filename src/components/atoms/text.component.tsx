import { ReactNode } from "react"

export const Text = ({
    type,
    children
}: {
    type: 'title' | 'error',
    children: ReactNode
}) => {

    if (type === 'title') {
        return <h1
            className="text-[20px] font-bold"
        >{children}</h1>
    }

    if (type === 'error') {
        return <p
            className="text-[14px] text-error"
        >{children}</p>
    }
}