import Image from "next/image"
import logo from '../../../public/logo.svg'

export const NavBar = () => {

    return (
        <div className="py-[25px] px-[75px] border-b border-layer-3">
            <Image
                src={logo}
                width={100}
                alt="Kanban logo"
            />
        </div>
    )
}