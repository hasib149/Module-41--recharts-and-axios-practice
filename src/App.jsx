import axios from "axios";
import "./App.css";
import Axios from "./assets/Axios";
import Graph from "./assets/Graph";
import PieCharts from "./assets/PieCharts";
import PieChart from "./assets/PieCharts";
import Recharts from "./assets/Recharts";
import { Suspense } from "react";

const marksData = axios.get("/marks.json");

function App() {
  return (
    <>
      <Recharts></Recharts>
      <div>
        <Graph></Graph>
      </div>

      <div>
        <PieCharts></PieCharts>
      </div>

      <div>
        <Suspense
          fallback={<span className="loading loading-bars loading-xl"></span>}
        >
          <Axios marksData={marksData}></Axios>
        </Suspense>
      </div>
    </>
  );
}

export default App;
