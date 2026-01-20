import { Board } from "../components/organisms/board.component";
import { getLanes } from "../repositories/lanes/getLanes.repository";
import { Lane } from "../dto/lane.dto";
import { Text } from "../components/atoms/text.component";
import { CreateLane } from "../components/molecules/createLane.component";
import styles from './page.module.css'
import { Ticket } from "../dto/ticket.dto";
import { getTickets } from "../repositories/tickets/getTickets.repository";
import { CreateTicket } from "../components/molecules/createTicket.component";
import { User } from "../dto/user.dto";
import { getUsers } from "../repositories/users/getUsers.repository";

export default async function Home() {

  const lanes: Lane[] = await getLanes()
  const tickets: Ticket[] = await getTickets()
  const users: User[] = await getUsers()

  return (
    <main className="px-[75px] py-[30px]">

      {/* Header */}
      <div className="py-[10px]" id={styles.header}>
        <Text type="title">Mijn Kanban board</Text>
        <div className="flex gap-[10px]">
          <CreateLane/>
          <CreateTicket lanes={lanes} users={users}/>
        </div>
      </div>

      {/* Board */}
      <Board lanesFromServer={lanes} ticketsFromServer={tickets}/>
    </main>
  );
}