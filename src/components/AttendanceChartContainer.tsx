import Image from "next/image";
import AttendanceChart from "./AttendanceChart";
import prisma from "@/lib/prisma";

const AttendanceChartContainer = async () => {
  const today = new Date();
  const dayOfWeek = today.getDay();
  const daysSinceMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;

  // Start of last Monday (00:00:00)
  const lastMonday = new Date(today);
  lastMonday.setDate(today.getDate() - daysSinceMonday);
  lastMonday.setHours(0, 0, 0, 0);

  // End of today (23:59:59)
  const endOfToday = new Date(today);
  endOfToday.setHours(23, 59, 59, 999);

  const resData = await prisma.attendance.findMany({
    where: {
      date: {
        gte: lastMonday,
        lte: endOfToday,
      },
    },
    select: {
      date: true,
      present: true,
    },
  });

  // console.log(data)

  const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri"];

  const attendanceMap: { [key: string]: { present: number; absent: number } } =
    {
      Mon: { present: 0, absent: 0 },
      Tue: { present: 0, absent: 0 },
      Wed: { present: 0, absent: 0 },
      Thu: { present: 0, absent: 0 },
      Fri: { present: 0, absent: 0 },
    };

  interface AttendanceRecord {
    date: Date;
    present: boolean;
  }

  interface AttendanceMap {
    [key: string]: {
      present: number;
      absent: number;
    };
  }

  (resData as AttendanceRecord[]).forEach((item: AttendanceRecord) => {
    const itemDate: Date = new Date(item.date);
    const dayOfWeek: number = itemDate.getDay();

    if (dayOfWeek >= 1 && dayOfWeek <= 5) {
      const dayName: string = daysOfWeek[dayOfWeek - 1];

      if (item.present) {
        (attendanceMap as AttendanceMap)[dayName].present += 1;
      } else {
        (attendanceMap as AttendanceMap)[dayName].absent += 1;
      }
    }
  });

  const data = daysOfWeek.map((day) => ({
    name: day,
    present: attendanceMap[day].present,
    absent: attendanceMap[day].absent,
  }));

  return (
    <div className="bg-white rounded-lg p-4 h-full">
      <div className="flex justify-between items-center">
        <h1 className="text-lg font-semibold">Attendance</h1>
        <Image src="/moreDark.png" alt="" width={20} height={20} />
      </div>
      <AttendanceChart data={data} />
    </div>
  );
};

export default AttendanceChartContainer;
