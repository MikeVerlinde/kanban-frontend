import lowest from '../../../public/priority_lowest.svg'
import low from '../../../public/priority_low.svg'
import medium from '../../../public/priority_medium.svg'
import high from '../../../public/priority_high.svg'
import highest from '../../../public/priority_highest.svg'
import { TicketPriority } from '@/src/dto/ticket.dto'
import Image from 'next/image'

export const Priority = ({
    priority
}: {
    priority: TicketPriority
}) => {

    const priorityToImage: Record<any, any> = {
        LOWEST: lowest,
        LOW: low,
        MEDIUM: medium,
        HIGH: high,
        HIGHEST: highest,
    }

    const src = priorityToImage[priority]

    return (
        <Image
            alt='Priority'
            width={15}
            src={src}
        />
    )
}