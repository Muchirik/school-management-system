// import ClassListPage from "@/app/(dashboard)/list/classes/page";
import { Day, PrismaClient, UserSex } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  try {
    // use transaction to ensure all operations succeed or fail together
    await prisma.$transaction(async (tx) => {
      // Clear existing data (be careful with this in production!)
      const tables = [
        "Attendance",
        "Result",
        "Exam",
        "Assignment",
        "Lesson",
        "Student",
        "Parent",
        "Teacher",
        "Class",
        "Grade",
        "Subject",
        "Event",
        "Announcement",
        "Admin",
      ];

      for (const table of tables) {
        await tx.$executeRawUnsafe(`TRUNCATE TABLE "${table}" CASCADE;`);
      }

      // ADMIN
      await tx.admin.createMany({
        data: [
          { id: "admin1", username: "admin1" },
          { id: "admin2", username: "admin2" },
        ],
      });

      // GRADE
      await tx.grade.createMany({
        data: [1, 2, 4, 5, 6].map((level) => ({ level })),
      });

      // Verify grades were created
      const grades = await tx.grade.findMany();
      if (grades.length === 0) {
        throw new Error("No grades found - cannot create classes");
      }

      // SUBJECT
      await tx.subject.createMany({
        data: [
          "Mathematics",
          "Science",
          "English",
          "History",
          "Geography",
          "Physics",
          "Chemistry",
          "Biology",
          "Computer Science",
          "Art",
          "Physical Education",
          "Music",
        ].map((name) => ({ name })),
      });

      // TEACHER
      const teacherData = [
        { firstName: "Sarah", lastName: "Williams", sex: UserSex.FEMALE },
        { firstName: "Michael", lastName: "Brown", sex: UserSex.MALE },
        { firstName: "Emily", lastName: "Davis", sex: UserSex.FEMALE },
        { firstName: "David", lastName: "Miller", sex: UserSex.MALE },
        { firstName: "Jennifer", lastName: "Wilson", sex: UserSex.FEMALE },
        { firstName: "Robert", lastName: "Moore", sex: UserSex.MALE },
        { firstName: "Jessica", lastName: "Taylor", sex: UserSex.FEMALE },
        { firstName: "Thomas", lastName: "Anderson", sex: UserSex.MALE },
        { firstName: "Amanda", lastName: "Thomas", sex: UserSex.FEMALE },
        { firstName: "Christopher", lastName: "Jackson", sex: UserSex.MALE },
      ];

      const bloodTypes = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
      const teacherAddresses = [
        "123 Oak Street, Springfield",
        "456 Maple Avenue, Rivertown",
        "789 Pine Road, Lakeside",
        "321 Elm Boulevard, Hill Valley",
        "654 Cedar Lane, Greenville",
      ];

      for (let i = 0; i < teacherData.length; i++) {
        const teacher = teacherData[i];
        await tx.teacher.create({
          data: {
            id: `teacher${i + 1}`,
            username: `${teacher.firstName.toLowerCase()}-${teacher.lastName.toLowerCase()}`,
            name: teacher.firstName,
            surname: teacher.lastName,
            email: `${teacher.firstName.toLowerCase()}.${teacher.lastName.toLowerCase()}@school.edu`,
            phone: `555-${1000 + i}`,
            address: teacherAddresses[i % teacherAddresses.length],
            bloodType: bloodTypes[i % bloodTypes.length],
            sex: teacher.sex,
            birthday: new Date(1980 + (i % 10), 0, 1), // Ages between 30-40
          },
        });
      }

      // CLASS
      interface SeedClass {
        name: string;
        gradeId: number;
        capacity: number;
        supervisorId: string | null;
      }

      interface SeedGrade {
        id: number;
        level: number;
      }

      const classes: Awaited<ReturnType<typeof tx.class.create>>[] =
        await Promise.all(
          grades.flatMap((grade: SeedGrade) =>
            ["A", "B"].map((className: string) =>
              tx.class.create({
                data: {
                  name: `${grade.level}${className}`,
                  gradeId: grade.id,
                  capacity: 25,
                  supervisorId: null,
                } as SeedClass,
              })
            )
          )
        );

      const teachers = await tx.teacher.findMany();
      // Assign supervisors
      await Promise.all(
        classes.map((classItem, i) =>
          tx.class.update({
            where: { id: classItem.id },
            data: { supervisorId: teachers[i % teachers.length].id },
          })
        )
      );

      // Connect teachers to subjects
      const allSubjects = await tx.subject.findMany();
      const allTeachers = await tx.teacher.findMany();

      for (let i = 0; i < allTeachers.length; i++) {
        const teacher = allTeachers[i];
        const subjectsToConnect = [
          allSubjects[i % allSubjects.length].id,
          allSubjects[(i + 2) % allSubjects.length].id,
        ];

        await tx.teacher.update({
          where: { id: teacher.id },
          data: {
            subjects: {
              connect: subjectsToConnect.map((id) => ({ id })),
            },
          },
        });
      }

      // PARENT
      const parentData = [
        { firstName: "John", lastName: "Smith" },
        { firstName: "Mary", lastName: "Johnson" },
        { firstName: "James", lastName: "Williams" },
        { firstName: "Patricia", lastName: "Brown" },
        { firstName: "Robert", lastName: "Jones" },
        { firstName: "Jennifer", lastName: "Garcia" },
        { firstName: "Michael", lastName: "Miller" },
        { firstName: "Linda", lastName: "Davis" },
        { firstName: "William", lastName: "Rodriguez" },
        { firstName: "Elizabeth", lastName: "Martinez" },
      ];

      const parentAddresses = [
        "123 Main St, Anytown",
        "456 Oak Ave, Somewhere",
        "789 Pine Rd, Nowhere",
        "321 Elm Blvd, Everywhere",
        "654 Cedar Ln, Anywhere",
      ];

      for (let i = 0; i < parentData.length; i++) {
        const parent = parentData[i];
        await tx.parent.create({
          data: {
            id: `parent${i + 1}`,
            username: `${parent.firstName.toLowerCase()}.${parent.lastName.toLowerCase()}`,
            name: parent.firstName,
            surname: parent.lastName,
            email: `${parent.firstName.toLowerCase()}.${parent.lastName.toLowerCase()}@example.com`,
            phone: `555-${2000 + i}`,
            address: parentAddresses[i % parentAddresses.length],
          },
        });
      }

      // STUDENT
      const studentFirstNames = {
        [UserSex.MALE]: ["Liam", "Noah", "Oliver", "Elijah", "James"],
        [UserSex.FEMALE]: ["Emma", "Olivia", "Ava", "Isabella", "Sophia"],
      };

      const studentLastNames = [
        "Smith",
        "Johnson",
        "Williams",
        "Brown",
        "Jones",
        "Garcia",
        "Miller",
        "Davis",
        "Rodriguez",
        "Martinez",
      ];

      const allParents = await tx.parent.findMany();
      const parentCount = allParents.length;

      for (let i = 1; i <= 50; i++) {
        const sex = i % 2 === 0 ? UserSex.MALE : UserSex.FEMALE;
        const firstName =
          studentFirstNames[sex][
            Math.floor(Math.random() * studentFirstNames[sex].length)
          ];
        const lastName =
          studentLastNames[Math.floor(Math.random() * studentLastNames.length)];
        const gradeId = (i % 6) + 1;
        const classOptions = await tx.class.findMany({ where: { gradeId } });
        const classId =
          classOptions[Math.floor(Math.random() * classOptions.length)].id;

        // Ensure parentId is within bounds of existing parents
        const parentIndex = Math.min(Math.ceil(i / 3) - 1, parentCount - 1);
        const parentId = allParents[parentIndex].id;

        await tx.student.create({
          data: {
            id: `student${i}`,
            username: `${firstName.toLowerCase()}-${lastName.toLowerCase()}-${i}`,
            name: firstName,
            surname: lastName,
            email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@student.school.edu`,
            phone: `555-${3000 + i}`,
            address: parentAddresses[i % parentAddresses.length],
            bloodType: bloodTypes[i % bloodTypes.length],
            sex,
            parentId,
            gradeId,
            classId,
            birthday: new Date(2010 + gradeId, i % 12, (i % 28) + 1), // Roughly age 11-16
          },
        });
      }

      // LESSON - Create a weekly schedule
      const days = Object.values(Day);
      const allClasses = await tx.class.findMany();

      for (const classItem of allClasses) {
        const classSubjects = await tx.subject.findMany({
          take: 6, // 6 subjects per class
          orderBy: { id: "asc" }, // Just to get consistent ordering
        });

        for (const day of days) {
          const lessonsPerDay = 5; // 5 lessons per day
          let startHour = 8; // School starts at 8am

          for (let i = 0; i < lessonsPerDay; i++) {
            const subject = classSubjects[i % classSubjects.length];
            const subjectTeachers = await tx.teacher.findMany({
              where: {
                subjects: { some: { id: subject.id } },
              },
            });

            if (subjectTeachers.length === 0) continue;

            const teacher =
              subjectTeachers[
                Math.floor(Math.random() * subjectTeachers.length)
              ];

            await tx.lesson.create({
              data: {
                name: `${subject.name}`,
                day,
                startTime: new Date(2023, 0, 1, startHour, 0, 0),
                endTime: new Date(2023, 0, 1, startHour + 1, 0, 0), // 1 hour lessons
                subjectId: subject.id,
                classId: classItem.id,
                teacherId: teacher.id,
              },
            });

            startHour += 1;
            if (i === 2) {
              startHour += 1; // Longer break after 3rd lesson
            }
          }
        }
      }

      // EXAM - Midterms and finals for each subject
      const examTypes = ["Midterm", "Final"];
      const allLessons = await tx.lesson.findMany();

      for (const examType of examTypes) {
        for (let i = 0; i < allLessons.length; i += 3) {
          // Create exams for 1/3 of lessons
          const lesson = allLessons[i];
          await tx.exam.create({
            data: {
              title: `${examType} Exam - ${lesson.name}`,
              startTime: new Date(
                2023,
                examType === "Midterm" ? 3 : 6,
                1,
                9,
                0,
                0
              ),
              endTime: new Date(
                2023,
                examType === "Midterm" ? 3 : 6,
                1,
                11,
                0,
                0
              ),
              lessonId: lesson.id,
            },
          });
        }
      }

      // ASSIGNMENT - Regular assignments
      const assignmentTypes = ["Homework", "Project", "Essay"];

      for (let i = 0; i < allLessons.length; i++) {
        const lesson = allLessons[i];
        const type = assignmentTypes[i % assignmentTypes.length];

        await tx.assignment.create({
          data: {
            title: `${type} ${i + 1} - ${lesson.name}`,
            startDate: new Date(2023, 0, 1 + i * 14), // Every 2 weeks
            dueDate: new Date(2023, 0, 7 + i * 14), // 1 week to complete
            lessonId: lesson.id,
          },
        });
      }

      // RESULT - Generate realistic grades
      const allStudents = await tx.student.findMany();
      const allExams = await tx.exam.findMany();
      const allAssignments = await tx.assignment.findMany();

      // Exam results
      for (const exam of allExams) {
        const lesson = await tx.lesson.findUnique({
          where: { id: exam.lessonId },
          include: { class: true },
        });

        if (!lesson) continue;

        const classStudents = await tx.student.findMany({
          where: { classId: lesson.class.id },
        });

        for (const student of classStudents) {
          const score = Math.min(
            100,
            Math.max(50, Math.round(75 + (Math.random() * 20 - 10)))
          );

          await tx.result.create({
            data: {
              score,
              studentId: student.id,
              examId: exam.id,
            },
          });
        }
      }

      // Assignment results
      for (const assignment of allAssignments) {
        const lesson = await tx.lesson.findUnique({
          where: { id: assignment.lessonId },
          include: { class: true },
        });

        if (!lesson) continue;

        const classStudents = await tx.student.findMany({
          where: { classId: lesson.class.id },
        });

        for (const student of classStudents) {
          const score = Math.min(
            100,
            Math.max(60, Math.round(80 + (Math.random() * 15 - 7.5)))
          );

          await tx.result.create({
            data: {
              score,
              studentId: student.id,
              assignmentId: assignment.id,
            },
          });
        }
      }

      // ATTENDANCE - Generate realistic attendance patterns
      const schoolYearStart = new Date(2023, 0, 1);
      const schoolYearEnd = new Date(2023, 5, 30); // End of June

      for (const student of allStudents) {
        const classLessons = await tx.lesson.findMany({
          where: { classId: student.classId },
        });

        let currentDate = new Date(schoolYearStart);
        while (currentDate <= schoolYearEnd) {
          for (const lesson of classLessons) {
            if (currentDate.getDay() === days.indexOf(lesson.day) + 1) {
              // +1 because getDay() is 0-6 (Sun-Sat)
              const present = Math.random() > 0.05; // 95% chance of being present

              await tx.attendance.create({
                data: {
                  date: new Date(currentDate),
                  present,
                  studentId: student.id,
                  lessonId: lesson.id,
                },
              });
            }
          }
          currentDate = new Date(
            currentDate.setDate(currentDate.getDate() + 1)
          );
        }
      }

      // EVENT - School events
      const eventTemplates = [
        {
          title: "Parent-Teacher Conference",
          desc: "Meet with teachers to discuss student progress",
        },
        { title: "Sports Day", desc: "Annual inter-class sports competition" },
        { title: "Science Fair", desc: "Student science projects exhibition" },
      ];

      for (let i = 0; i < 10; i++) {
        const template = eventTemplates[i % eventTemplates.length];
        const classId =
          Math.random() > 0.7
            ? null
            : allClasses[Math.floor(Math.random() * allClasses.length)].id;

        await tx.event.create({
          data: {
            title: template.title,
            description: template.desc,
            startTime: new Date(2023, i % 6, (i % 28) + 1, 9, 0, 0),
            endTime: new Date(2023, i % 6, (i % 28) + 1, 12, 0, 0),
            classId,
          },
        });
      }

      // ANNOUNCEMENT - School announcements
      const announcementTemplates = [
        {
          title: "School Closure",
          desc: "School will be closed next Monday for maintenance",
        },
        { title: "Exam Schedule", desc: "Final exam schedule has been posted" },
        {
          title: "Dress Code Reminder",
          desc: "Please ensure students adhere to the dress code policy",
        },
      ];

      for (let i = 0; i < 10; i++) {
        const template =
          announcementTemplates[i % announcementTemplates.length];
        const classId =
          Math.random() > 0.5
            ? null
            : allClasses[Math.floor(Math.random() * allClasses.length)].id;

        await tx.announcement.create({
          data: {
            title: template.title,
            description: template.desc,
            date: new Date(2023, i % 6, (i % 28) + 1),
            classId,
          },
        });

        console.log("Database seeded successfully!");
        // End of for loop for announcements
      } // End of transaction callback
    }); // Close prisma.$transaction
  } catch (error) {
    console.log("Error seeding database:", error);
    throw error; // Rethrow to ensure transaction fails
  }
} // Close main function

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("Error during seeding:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
