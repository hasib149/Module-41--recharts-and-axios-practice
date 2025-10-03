import React from "react";
import { CartesianGrid, Legend, Line, LineChart, XAxis, YAxis } from "recharts";

const resultData = [
  { id: 1, name: "আরিফ", physics: 85, chemistry: 78, math: 92, bangla: 88 },
  { id: 2, name: "সাবিনা", physics: 72, chemistry: 69, math: 80, bangla: 75 },
  { id: 3, name: "হাসান", physics: 90, chemistry: 85, math: 95, bangla: 82 },
  { id: 4, name: "জাহিদ", physics: 64, chemistry: 70, math: 60, bangla: 68 },
  { id: 5, name: "মিম", physics: 78, chemistry: 74, math: 85, bangla: 80 },
  { id: 6, name: "রাফি", physics: 55, chemistry: 60, math: 58, bangla: 65 },
  { id: 7, name: "সুমি", physics: 88, chemistry: 82, math: 90, bangla: 85 },
  { id: 8, name: "মাসুদ", physics: 69, chemistry: 72, math: 75, bangla: 70 },
  { id: 9, name: "তানিয়া", physics: 95, chemistry: 90, math: 98, bangla: 92 },
  { id: 10, name: "ফাহিম", physics: 81, chemistry: 76, math: 84, bangla: 79 },
];

const Graph = () => {
  return (
    <div>
      <LineChart
        width={600}
        height={300}
        data={resultData}
        margin={{ top: 5, right: 20, bottom: 5, left: 0 }}
      >
        <CartesianGrid stroke="#aaa" strokeDasharray="5 5"></CartesianGrid>
        <Line
          type="monotone"
          dataKey="chemistry"
          stroke="purple"
          strokeWidth={2}
        ></Line>
        <Line
          type="monotone"
          dataKey="physics"
          stroke="orange"
          strokeWidth={2}
        ></Line>
        <XAxis dataKey="name"></XAxis>
        <YAxis
          width="auto"
          label={{ value: "UV", position: "insideLeft", angle: -90 }}
        ></YAxis>
        <Legend align="right"></Legend>
      </LineChart>
    </div>
  );
};

export default Graph;
