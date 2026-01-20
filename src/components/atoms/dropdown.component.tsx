'use client'

import { useState } from "react"
import arrow from '../../../public/arrow_down.svg'
import Image from "next/image"
import styles from './dropdown.module.css'

type Option = {
    value: number | string
    label: string
}

interface Props {
    id: string,
    name: string,
    label: string,
    options: Option[],
    required?: boolean
}


export const Dropdown = ({
    id,
    name,
    label,
    options,
    required,
}: Props) => {

    const [isOpen, setIsOpen] = useState<boolean>(false)
    const [selected, setSelected] = useState<Option>(options[0])

    return (
        <div className="grid gap-y-[5px] relative">
            {/* Hidden input */}
            <input
                type="hidden"
                id={id}
                name={name}
                value={selected.value}
                required={required}
            />

            {/* Label */}
            <label
                htmlFor={id}
                className="text-gray text-xs font-medium"
            >
                {label}
            </label>

            {/* Dropdown button */}
            <button
                type="button"
                id={id}
                className={`${styles.button} bg-layer-2 text-left rounded-[5px] text-base py-[10px] px-[17px] hover:cursor-pointer`}
                onClick={() => setIsOpen(prev => !prev)}
            >
                {selected.label}
                <Image
                    alt="Arrow down"
                    src={arrow}
                    width={12}
                />
            </button>

            {/* Dropdown */}
            {
                isOpen &&
                <div className="bg-layer-3 absolute top-[110%] left-0 w-full rounded-[5px] z-999999">
                    {
                        options.map(o => {
                            return (
                                <button
                                    key={o.value}
                                    type="button"
                                    className="block w-full text-left py-[14px] px-[17px] border-b border-black hover:cursor-pointer font-medium"
                                    onClick={() => {
                                        setSelected(o)
                                        setIsOpen(false)
                                    }}
                                >
                                    {o.label}
                                </button>
                            )
                        })
                    }
                </div>
            }
        </div>
    )
}