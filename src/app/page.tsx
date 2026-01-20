import { Board } from "../components/organisms/board.component";
import { getLanes } from "../repositories/lanes/getLanes.repository";
import { Lane } from "../dto/lane.dto";
import { Text } from "../components/atoms/text.component";
import { CreateLane } from "../components/molecules/createLane.component";
import styles from './page.module.css'

export default async function Home() {

  const lanes: Lane[] = await getLanes()

  return (
    <main className="px-[75px] py-[30px]">

      {/* Header */}
      <div className="py-[10px]" id={styles.header}>
        <Text type="title">Mijn Kanban board</Text>
        <div>
          <CreateLane/>
        </div>
      </div>

      {/* Board */}
      <Board lanes={lanes}/>
    </main>
  );
}