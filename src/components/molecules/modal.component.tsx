import { Dispatch, ReactNode, SetStateAction } from "react"

export const Modal = ({
    children,
    isOpen,
    setIsOpen
}: {
    children: ReactNode,
    isOpen: boolean,
    setIsOpen: Dispatch<SetStateAction<boolean>>
}) => {

    if (!isOpen) return undefined


    return (
        <div
            className="z-999999 grid items-center justify-items-center fixed top-0 left-0 w-full h-screen backdrop-blur-sm hover:cursor-pointer"
            onClick={() => setIsOpen(false)}
        >
            <div
                className="border border-layer-3 bg-black hover:cursor-default py-[40px] px-[50px] rounded-[20px]"
                onClick={(e) => e.stopPropagation()}
            >
                {children}
            </div>
        </div>
    )
}