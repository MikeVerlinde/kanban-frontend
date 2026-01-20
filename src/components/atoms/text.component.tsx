import { ReactNode } from "react"

export const Text = ({
    type,
    children
}: {
    type: 'title' | 'error' | 'label' | 'body',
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

    if (type === 'label') {
        return <p
            className="text-gray text-xs font-medium"
        >{children}</p>
    }

    if (type === 'body') {
        return <p 
            className="text-white text-base font-medium"
        >{children}</p>
    }
}