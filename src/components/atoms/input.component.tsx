'use client'

import { InputHTMLAttributes } from "react"

interface Props extends InputHTMLAttributes<HTMLInputElement> {
    id: string,
    name: string,
    label: string,
}

export const Input = ({
    id,
    label,
    ...rest
}: Props) => {

    return (
        <div className="grid gap-y-[5px]">

            {/* Label */}
            <label
                htmlFor={id}
                className="text-gray text-xs font-medium"
            >
                {label}
            </label>

            {/* Input */}
            <input
                id={id}
                className="bg-layer-2 rounded-[5px] text-base py-[10px] px-[17px] focus:outline-solid focus:outline-blue-light focus:outline-[2px]"
                {...rest}
            />
        </div>
    )
}