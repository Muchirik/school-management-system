import { PrismaClient, Day, UserSex, } from "@prisma/client";
const prisma = new PrismaClient();

// export enum Day {
//   MONDAY = "MONDAY",
//   TUESDAY = "TUESDAY",
//   WEDNESDAY = "WEDNESDAY",
//   THURSDAY = "THURSDAY",
//   FRIDAY = "FRIDAY",
// }
// export enum UserSex {
//   MALE = "MALE",
//   FEMALE = "FEMALE",
// OTHER = "OTHER",
// }
async function main() {
  try {
    // 1. Clear existing data safely
    await prisma.$transaction([
      prisma.attendance.deleteMany(),
      prisma.result.deleteMany(),
      prisma.exam.deleteMany(),
      prisma.assignment.deleteMany(),
      prisma.lesson.deleteMany(),
      prisma.student.deleteMany(),
      prisma.parent.deleteMany(),
      prisma.teacher.deleteMany(),
      prisma.class.deleteMany(),
      prisma.grade.deleteMany(),
      prisma.subject.deleteMany(),
      prisma.event.deleteMany(),
      prisma.announcement.deleteMany(),
      prisma.admin.deleteMany(),
    ]);

    // 2. Create data in proper order with verification
    // ADMIN
    await prisma.admin.createMany({
      data: [
        { id: "admin1", username: "admin1" },
        { id: "admin2", username: "admin2" },
      ],
    });

    // GRADE
    const grades = await Promise.all(
      [1, 2, 3, 4, 5, 6].map((level) =>
        prisma.grade.create({ data: { level } })
      )
    );
    console.log(`Created ${grades.length} grades`);

    // SUBJECT
    const subjects = await prisma.subject.createMany({
      data: [
        { name: "Mathematics" },
        { name: "Science" },
        { name: "English" },
        { name: "History" },
        { name: "Geography" },
        { name: "Physics" },
        { name: "Chemistry" },
        { name: "Biology" },
        { name: "Computer Science" },
        { name: "Art" },
        { name: "Physical Education" },
        { name: "Music" },
      ],
    });
    console.log(`Created ${subjects.count} subjects`);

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

    const teachers = await Promise.all(
      teacherData.map((teacher, i) =>
        prisma.teacher.create({
          data: {
            id: `teacher${i + 1}`,
            username: `${teacher.firstName.toLowerCase()}-${teacher.lastName.toLowerCase()}`,
            name: teacher.firstName,
            surname: teacher.lastName,
            email: `${teacher.firstName.toLowerCase()}.${teacher.lastName.toLowerCase()}@teacher.alpha.ac.ke`,
            phone: `555-${1000 + i}`,
            address: teacherAddresses[i % teacherAddresses.length],
            bloodType: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"][
              i % 8
            ],
            sex: teacher.sex,
            birthday: new Date(1980 + (i % 10), 0, 1),
          },
        })
      )
    );
    console.log(`Created ${teachers.length} teachers`);

    // CLASS
    const classes = await Promise.all(
      grades.flatMap((grade) =>
        ["A", "B"].map((className) =>
          prisma.class.create({
            data: {
              name: `${grade.level}${className}`,
              gradeId: grade.id,
              capacity: 25,
              supervisorId: teachers[(grade.level - 1) % teachers.length].id,
            },
          })
        )
      )
    );
    console.log(`Created ${classes.length} classes`);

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
      { firstName: "David", lastName: "Wilson" },
      { firstName: "Barbara", lastName: "Anderson" },
      { firstName: "Richard", lastName: "Taylor" },
      { firstName: "Susan", lastName: "Thomas" },
      { firstName: "Joseph", lastName: "Hernandez" },
      { firstName: "Jessica", lastName: "Moore" },
      { firstName: "Thomas", lastName: "Martin" },
      { firstName: "Sarah", lastName: "Jackson" },
      { firstName: "Charles", lastName: "Thompson" },
      { firstName: "Karen", lastName: "White" },
      { firstName: "Christopher", lastName: "Lopez" },
      { firstName: "Nancy", lastName: "Lee" },
      { firstName: "Daniel", lastName: "Gonzalez" },
      { firstName: "Lisa", lastName: "Harris" },
      { firstName: "Matthew", lastName: "Clark" },
      { firstName: "Betty", lastName: "Lewis" },
      { firstName: "Anthony", lastName: "Robinson" },
      { firstName: "Margaret", lastName: "Walker" },
      { firstName: "Mark", lastName: "Perez" },
      { firstName: "Sandra", lastName: "Hall" },
      { firstName: "Donald", lastName: "Young" },
      { firstName: "Ashley", lastName: "Allen" },
      { firstName: "Steven", lastName: "Sanchez" },
      { firstName: "Kimberly", lastName: "Wright" },
      { firstName: "Paul", lastName: "King" },
      { firstName: "Emily", lastName: "Scott" },
      { firstName: "Andrew", lastName: "Green" },
      { firstName: "Donna", lastName: "Baker" },
      { firstName: "Joshua", lastName: "Adams" },
      { firstName: "Michelle", lastName: "Nelson" },
      { firstName: "Kevin", lastName: "Hill" },
      { firstName: "Dorothy", lastName: "Ramirez" },
      { firstName: "Brian", lastName: "Campbell" },
      { firstName: "Amanda", lastName: "Mitchell" },
      { firstName: "George", lastName: "Roberts" },
      { firstName: "Melissa", lastName: "Carter" },
      { firstName: "Edward", lastName: "Phillips" },
      { firstName: "Deborah", lastName: "Evans" },
      { firstName: "Ronald", lastName: "Turner" },
      { firstName: "Stephanie", lastName: "Torres" },
      { firstName: "Timothy", lastName: "Parker" },
      { firstName: "Rebecca", lastName: "Collins" },
      { firstName: "Jason", lastName: "Edwards" },
      { firstName: "Sharon", lastName: "Stewart" },
      { firstName: "Jeffrey", lastName: "Flores" },
      { firstName: "Laura", lastName: "Morris" },
      { firstName: "Ryan", lastName: "Nguyen" },
      { firstName: "Cynthia", lastName: "Murphy" },
      { firstName: "Jacob", lastName: "Rivera" },
      { firstName: "Kathleen", lastName: "Cook" },
    ];

    const parentAddresses = [
      "123 Main St, Anytown",
      "456 Oak Ave, Somewhere",
      "789 Pine Rd, Nowhere",
      "321 Elm Blvd, Everywhere",
      "654 Cedar Ln, Anywhere",
      "123 Main St, Anytown, USA",
      "456 Oak Ave, Somewhere, CA",
      "789 Pine Rd, Nowhere, TX",
      "321 Elm Blvd, Everywhere, NY",
      "654 Cedar Ln, Anywhere, FL",
      "101 Maple Dr, Hometown, OH",
      "202 Birch St, Elsewhere, WA",
      "303 Spruce Ct, Otherside, CO",
      "404 Willow Way, Faraway, AZ",
      "505 Redwood Blvd, Distant, OR",
      "606 Magnolia Ln, Remote, GA",
      "707 Juniper Pl, Secluded, NC",
      "808 Aspen Cir, Hidden, VA",
      "909 Sycamore Tr, Unknown, MI",
      "111 Dogwood Ave, Nomad, PA",
      "222 Chestnut Rd, Wander, IL",
      "333 Acorn Blvd, Drift, MA",
      "444 Palm St, Roam, NJ",
      "555 Sequoia Dr, Journey, TN",
      "666 Olive Ln, Voyage, IN",
      "777 Cherry Ct, Odyssey, MD",
      "888 Peach Way, Trek, WI",
      "999 Apple Rd, Quest, MN",
      "112 Berry Blvd, Venture, MO",
      "223 Grape Ave, Passage, UT",
      "334 Lemon Dr, Expedition, OK",
      "445 Mango Ln, Safari, LA",
      "556 Kiwi Cir, Excursion, KY",
      "667 Banana Pl, Tour, SC",
      "778 Orange Way, Ride, AL",
      "889 Plum Rd, Cruise, AR",
      "990 Pear Blvd, Jaunt, MS",
      "121 Pineapple St, Stroll, IA",
      "232 Coconut Ave, March, KS",
      "343 Avocado Dr, Hike, NE",
      "454 Papaya Ln, Walk, NV",
      "565 Guava Ct, Wander, NM",
      "676 Fig Way, Roam, ID",
      "787 Date Rd, Trek, ME",
      "898 Berry Cir, Quest, NH",
      "919 Nutmeg Ave, Venture, RI",
      "122 Basil Blvd, Passage, DE",
      "233 Sage Dr, Expedition, VT",
      "344 Thyme Ln, Safari, WV",
      "455 Rosemary Pl, Excursion, SD",
      "566 Oregano Way, Tour, ND",
      "677 Mint Rd, Cruise, AK",
      "788 Cinnamon Blvd, Jaunt, HI",
      "899 Ginger St, Stroll, MT",
      "911 Vanilla Ave, March, WY",
    ];

    const parents = await Promise.all(
      parentData.map((parent, i) =>
        prisma.parent.create({
          data: {
            id: `parent${i + 1}`,
            username: `${parent.firstName.toLowerCase()}-${parent.lastName.toLowerCase()}`,
            name: parent.firstName,
            surname: parent.lastName,
            email: `${parent.firstName.toLowerCase()}.${parent.lastName.toLowerCase()}@parent.alpha.ac.ke`,
            phone: `555-${6000 + i}`,
            address: parentAddresses[i % parentAddresses.length],
            birthday: new Date(1980 + (i % 20), i % 12, (i % 28) + 1),
            bloodType: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"][
              i % 8
            ],
            sex: 1 % 2 === 0 ? UserSex.MALE : UserSex.FEMALE,
            // occupation: `Occupation ${i + 1}`,
            // employer: `Employer ${i + 1}`,
          },
        })
      )
    );
    console.log(`Created ${parents.length} parents`);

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

    const allParents = await prisma.parent.findMany();
    const parentCount = allParents.length;

    // Map grade levels to their actual database IDs
    const gradeLevelToId: { [level: number]: number } = {};
    interface Grade {
      id: number;
      level: number;
    }

    (grades as Grade[]).forEach((grade: Grade) => {
      gradeLevelToId[grade.level] = Number(grade.id);
    });

    for (let i = 1; i <= 100; i++) {
      const sex = i % 2 === 0 ? UserSex.MALE : UserSex.FEMALE;
      const firstName =
        studentFirstNames[sex][
          Math.floor(Math.random() * studentFirstNames[sex].length)
        ];
      const lastName =
        studentLastNames[Math.floor(Math.random() * studentLastNames.length)];
      const gradeLevel = (i % 6) + 1; // Grades 1 to 6
      const gradeId: number = gradeLevelToId[gradeLevel];
      const classOptions = await prisma.class.findMany({ where: { gradeId } });
      if (!classOptions || classOptions.length === 0) {
        throw new Error(`No classes found for gradeId ${gradeId}`);
      }
      const classId =
        classOptions[Math.floor(Math.random() * classOptions.length)].id;

      //Ensure parentId is within bounds of existing parents
      const parentIndex = Math.min(Math.ceil(i / 2) - 1, parentCount - 1);
      const parentId = allParents[parentIndex].id;

      await prisma.student.create({
        data: {
          id: `student${i}`,
          username: `${firstName.toLowerCase()}-${lastName.toLowerCase()}-${i}`,
          name: firstName,
          surname: lastName,
          email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}-${i}@student.alpha.ac.ke`,
          phone: `555-${3000 + i}`,
          address: parentAddresses[i % parentAddresses.length],
          bloodType: bloodTypes[i % bloodTypes.length],
          sex: sex,
          birthday: new Date(2010 + (i % 12), (i % 28) + 1), //Roughly age 11 to 16
          classId: classId,
          gradeId: gradeId,
          parentId: parentId,
        },
      });
    }
    const allStudents = await prisma.student.findMany();
    console.log(`Created ${allStudents.length} students`);

    const days = Object.values(Day);
    const allClasses = await prisma.class.findMany();

    for (const classItem of allClasses) {
      const classSubjects = await prisma.subject.findMany({
        take: 6, // 6 subjects per class
        orderBy: { id: "asc" }, // Just to get consistent ordering
      });
      for (const day of days) {
        const lessonsPerDay = 5;
        let startHour = 8; //school starts at 8
        // Assign subjects to teachers if not already assigned
        for (const subject of classSubjects) {
          const teachersForSubject = await prisma.teacher.findMany({
            where: {
              subjects: { some: { id: subject.id } },
            },
          });
          if (teachersForSubject.length === 0) {
            // Assign a random teacher to this subject
            const randomTeacher =
              teachers[Math.floor(Math.random() * teachers.length)];
            await prisma.teacher.update({
              where: { id: randomTeacher.id },
              data: {
                subjects: {
                  connect: { id: subject.id },
                },
              },
            });
          }
        }
        for (let i = 0; i < lessonsPerDay; i++) {
          const subject = classSubjects[i % classSubjects.length];
          const subjectTeachers = await prisma.teacher.findMany({
            where: {
              subjects: { some: { id: subject.id } },
            },
          });

          if (subjectTeachers.length === 0) continue;

          const teacher =
            subjectTeachers[Math.floor(Math.random() * subjectTeachers.length)];

          await prisma.lesson.create({
            data: {
              name: `${subject.name}`,
              day,
              startTime: new Date(2025, 0, 1, startHour, 0, 0),
              endTime: new Date(2025, 0, 1, startHour + 1, 0, 0), //1 hour lessons
              subjectId: subject.id,
              classId: classItem.id,
              teacherId: teacher.id,
            },
          });

          startHour += 1;
          if (i === 2) {
            startHour += 1; //longer break after 3rd lesson
          }
        }
      }
    }

    //EXAM - Midterms and Finals for each subject
    const examTypes = ["Midterm", "Final"];
    const examDates = [
      new Date(2025, 5, 15), // Midterms
      new Date(2025, 11, 15), // Finals
    ];
    const allLessons = await prisma.lesson.findMany();

    for (const examType of examTypes) {
      for (let i = 0; i < allLessons.length; i += 3) {
        // Create exams for 1/3 of lessons
        const lesson = allLessons[i];
        await prisma.exam.create({
          data: {
            title: `${examType} Exam - ${lesson.name}`,
            startTime: examDates[examTypes.indexOf(examType)],
            endTime: new Date(
              examDates[examTypes.indexOf(examType)].getTime() + 60 * 60 * 1000 // 1 hour exams
            ),
            lessonId: lesson.id,
          },
        });
      }
    }

    const allExams = await prisma.exam.findMany();
    console.log(`Created ${allLessons.length} Lessons`);
    console.log(`created ${allExams.length} Exams`);

    //ASSIGNMENTS - Regular assignments
    const assignmentTypes = ["Homework", "Project", "Essay"];

    for (let i = 0; i < allLessons.length; i++) {
      const lesson = allLessons[i];
      const type = assignmentTypes[i % assignmentTypes.length];

      await prisma.assignment.create({
        data: {
          title: `${type} ${i + 1} - ${lesson.name}`,
          startDate: new Date(2025, 0, 1 + i * 14), //Every two weeks
          dueDate: new Date(2025, 0, 7 + i * 14), // 7 days to complete
          lessonId: lesson.id,
        },
      });
    }
    const allAssignments = await prisma.assignment.findMany();
    console.log(`Created ${allAssignments.length} assignmnets`);

    //RESULTS - Generate realistic grades
    //Exam Results
    for (const exam of allExams) {
      const lesson = await prisma.lesson.findUnique({
        where: { id: exam.lessonId },
        include: { class: true },
      });
      if (!lesson) continue;

      const classStudents = await prisma.student.findMany({
        where: { classId: lesson.class.id },
      });

      for (const student of classStudents) {
        const score = Math.min(
          100,
          Math.max(50, Math.round(75 + (Math.random() * 20 - 10)))
        );

        await prisma.result.create({
          data: {
            score,
            studentId: student.id,
            examId: exam.id,
          },
        });
      }
    }
    // assignment results
    for (const assignment of allAssignments) {
      const lesson = await prisma.lesson.findUnique({
        where: { id: assignment.lessonId },
        include: { class: true },
      });
      if (!lesson) continue;

      const classStudents = await prisma.student.findMany({
        where: { classId: lesson.class.id },
      });

      for (const student of classStudents) {
        const score = Math.min(
          100,
          Math.max(60, Math.round(80 + (Math.random() * 20 - 10)))
        );

        await prisma.result.create({
          data: {
            score,
            studentId: student.id,
            assignmentId: assignment.id,
          },
        });
      }
    }
    const allResults = await prisma.result.findMany();
    console.log(`Created ${allResults.length} results`);

    //ATTENDANCE - Generate Attendance
    const schoolYearStart = new Date(2025, 0, 1);
    const schoolYearEnd = new Date(2025, 5, 30); //End of June

    for (const student of allStudents) {
      const classLessons = await prisma.lesson.findMany({
        where: { classId: student.classId },
      });

      let currentDate = new Date(schoolYearStart);
      while (currentDate <= schoolYearEnd) {
        for (const lesson of classLessons) {
          if (currentDate.getDay() === days.indexOf(lesson.day) + 1) {
            // +1 because getDay() is 0-6 (Sun-Sat)
            const present = Math.random() > 0.05; //95% chance of being present

            await prisma.attendance.create({
              data: {
                date: new Date(currentDate),
                present,
                studentId: student.id,
                lessonId: lesson.id,
              },
            });
          }
        }
        currentDate = new Date(currentDate.setDate(currentDate.getDate() + 1));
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

      await prisma.event.create({
        data: {
          title: template.title,
          description: template.desc,
          startTime: new Date(2025, i % 6, (i % 28) + 1, 9, 0, 0),
          endTime: new Date(2025, i % 6, (i % 28) + 1, 12, 0, 0),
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
      const template = announcementTemplates[i % announcementTemplates.length];
      const classId =
        Math.random() > 0.5
          ? null
          : allClasses[Math.floor(Math.random() * allClasses.length)].id;

      await prisma.announcement.create({
        data: {
          title: template.title,
          description: template.desc,
          date: new Date(2025, i % 6, (i % 28) + 1),
          classId,
        },
      });
    }
    console.log("Database seeded successfully!");
  } catch (error) {
    console.error("Error during seeding:", error);
    throw error;
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
