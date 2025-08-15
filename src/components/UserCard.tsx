import prisma from "@/lib/prisma";
import Image from "next/image";

const UserCard = async ({
  type,
}: {
  type: "admin" | "teacher" | "student" | "parent";
}) => {
  // Type safety: Use Prisma model types if available
  const modelMap = {
    admin: prisma.admin as typeof prisma.admin,
    teacher: prisma.teacher as typeof prisma.teacher,
    student: prisma.student as typeof prisma.student,
    parent: prisma.parent as typeof prisma.parent,
  };

  let data = 0;
  try {
    data = await (modelMap[type] as { count: (args?: any) => Promise<number> }).count({});
  } catch (error) {
    // Error handling: fallback to 0 and optionally log
    console.error(`Error fetching count for ${type}:`, error);
    data = 0;
  }

  // Dynamic academic year calculation
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  // Academic year starts in September (month 8)
  const academicYear =
    month >= 8
      ? `${year}/${(year + 1).toString().slice(-2)}`
      : `${year - 1}/${year.toString().slice(-2)}`;

  return (
    <div className="rounded-2xl odd:bg-kenPurple even:bg-kenYellow p-4 flex-1 min-w-[130px]">
      <div className="flex justify-between items-center">
        <span className="text-[10px] bg-white px-2 py-1 rounded-full text-green-600">
          {academicYear}
        </span>
        <Image src="/more.png" alt="More options" width={20} height={20} />
      </div>
      <h1 className="text-2xl font-semibold my-4">{data}</h1>
      <h2 className="capitalize text-sm font-medium text-gray-500">{type}s</h2>
    </div>
  );
};

export default UserCard;
