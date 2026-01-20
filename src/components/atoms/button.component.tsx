'use client'

import { ButtonHTMLAttributes, ReactNode } from "react";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode,
    color: 'primary' | 'secondary'
}

export const Button = ({
    children,
    color,
    ...rest
}: Props) => {

    let className: string = "px-[17px] py-[10px] rounded-[5px] font-semibold hover:cursor-pointer"
    if (color === 'primary') className += ' bg-blue-light text-black'
    if (color === 'secondary') className += ' bg-layer-3 text-white'

    return (
        <button
            className={className}
            {...rest}
        >{children}
        </button>
    )
}