"use client";

import Image from "next/image";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  {
    name: "Jan",
    paid: 4000,
    unpaid: 2400,
  },
  {
    name: "Feb",
    paid: 3000,
    unpaid: 1398,
  },
  {
    name: "Mar",
    paid: 2000,
    unpaid: 9800,
  },
  {
    name: "Apr",
    paid: 2780,
    unpaid: 3908,
  },
  {
    name: "May",
    paid: 1890,
    unpaid: 4800,
  },
  {
    name: "Jun",
    paid: 2390,
    unpaid: 3800,
  },
  {
    name: "Jul",
    paid: 3490,
    unpaid: 4300,
  },
  {
    name: "Aug",
    paid: 3490,
    unpaid: 4300,
  },
  {
    name: "Sep",
    paid: 3490,
    unpaid: 4300,
  },
  {
    name: "Oct",
    paid: 3490,
    unpaid: 4300,
  },
  {
    name: "Nov",
    paid: 3490,
    unpaid: 4300,
  },
  {
    name: "Dec",
    paid: 3490,
    unpaid: 4300,
  },
];

const FinanceChart = () => {
  return (
    <div className="bg-white rounded-xl w-full h-full p-4">
      <div className="flex justify-between items-center">
        <h1 className="text-lg md:text-2xl font-semibold">Fee</h1>
        <Image src="/moreDark.png" alt="" width={20} height={20} />
      </div>
      <ResponsiveContainer width="100%" height="90%">
        <LineChart
          width={500}
          height={300}
          data={data}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#ddd" />
          <XAxis
            dataKey="name"
            axisLine={false}
            tick={{ fill: "#d1d5db" }}
            tickLine={false}
            tickMargin={10}
          />
          <YAxis axisLine={false} tick={{ fill: "#d1d5db" }} tickLine={false}  tickMargin={20}/>
          {/* // styled tooltip */}
          <Tooltip  />
          <Legend
            align="center"
            verticalAlign="top"
            wrapperStyle={{ paddingTop: "10px", paddingBottom: "30px" }}
          />
          <Line
            type="monotone"
            dataKey="paid"
            stroke="#C3EBFA"
            strokeWidth={5}
          />
          <Line type="monotone" dataKey="unpaid" stroke="#CFCEFF" strokeWidth={5}/>
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default FinanceChart;
