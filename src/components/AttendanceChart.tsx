"use client";
import Image from "next/image";
import {
  BarChart,
  Bar,
  Rectangle,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          background: "#fff",
          border: "1px solid #eee",
          borderRadius: 10,
          padding: 10,
        }}
      >
        <strong>{label}</strong>
        <div>
          Present: <span style={{ color: "#FAE27C" }}>{payload[0].value}</span>
        </div>
        <div>
          Absent: <span style={{ color: "#3B82F6" }}>{payload[1].value}</span>
        </div>
      </div>
    );
  }
  return null;
};

const AttendanceChart = ({
  data,
}: {
  data: { name: string; present: number; absent: number }[];
}) => {
  // Empty state
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-400">
        No attendance data available.
      </div>
    );
  }
  return (
    <ResponsiveContainer width="100%" aspect={2.2}>
      <BarChart width={500} height={300} data={data} barSize={20}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ddd" />
        <XAxis
          dataKey="name"
          axisLine={false}
          tick={{ fill: "#d1d5db" }}
          tickLine={false}
          label={{
            value: "Day",
            position: "insideBottom",
            offset: -5,
            fill: "#9ca3af",
          }}
        />
        <YAxis
          axisLine={false}
          tick={{ fill: "#d1d5db" }}
          tickLine={false}
          label={{
            value: "Count",
            angle: -90,
            position: "insideLeft",
            fill: "#9ca3af",
          }}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend
          align="left"
          verticalAlign="top"
          wrapperStyle={{ paddingTop: "20px", paddingBottom: "40px" }}
          payload={[
            {
              value: "Present",
              type: "circle",
              id: "present",
              color: "#FAE27C",
            },
            { value: "Absent", type: "circle", id: "absent", color: "#3B82F6" },
          ]}
        />
        <Bar
          dataKey="present"
          fill="#FAE27C"
          legendType="circle"
          radius={[10, 10, 0, 0]}
          isAnimationActive={true}
        />
        <Bar
          dataKey="absent"
          fill="#3B82F6"
          legendType="circle"
          radius={[10, 10, 0, 0]}
          isAnimationActive={true}
        />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default AttendanceChart;
