import React, { use } from "react";
import { Bar, BarChart, XAxis, YAxis } from "recharts";

const Axios = ({ marksData }) => {
  const data = use(marksData);
  const dataFinal = data.data;
  //   console.log(dataFinal);

  const marksChartsData = dataFinal.map((studentData) => {
    const student = {
      id: studentData.id,
      name: studentData.name,
      physics: studentData.marks.physics,
      chemistry: studentData.marks.chemistry,
      bangla: studentData.marks.bangla,
    };
    return student;
  });
  console.log(marksChartsData);
  return (
    <div>
      <BarChart width={500} height={400} data={marksChartsData}>
        <XAxis dataKey="name"></XAxis>
        <YAxis></YAxis>
        <Bar dataKey="chemistry" fill="orange"></Bar>
        <Bar dataKey="bangla" fill="red"></Bar>
        {/* <Bar dataKey="physics" fill="blue"></Bar> */}
      </BarChart>
    </div>
  );
};

export default Axios;
