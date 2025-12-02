import Image from "next/image";
import Todo from "./todo"
import Sudoku from "./styles/sudoku/sudoku";
import FetchingApp from './fetchingApp'
export default function Home() {
  return (
    <div>
      <main >

        {/* <FetchingApp></FetchingApp> */}
        {/* <Todo></Todo> */}
        <Sudoku></Sudoku>
      </main>
    </div>
  );
}
