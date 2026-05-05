import Greeting from "./Greeting";
import ReadingList from "./ReadingList";

export default function App() {
  return (
    <main style={{ maxWidth: 640, margin: "40px auto", padding: "0 16px" }}>
      <Greeting name="Jeff" />
      <ReadingList />
    </main>
  );
}
