// src/data.js
export const sampleAgencies = [
  {
    id: 1000,
    agencyName: "Tech Solutions",
    agencyType: "IT",
    contactPersonName: "Alice Johnson",
    phoneNumber: "9876543210",
    email: "alice@techsolutions.com",
  },
];

export const sampleEmployees = [
  {
    id: 101,
    name: "John Doe",
    gender: "M",
    phone: "9876543210",
    address: "123 Main Street, New York, USA",
    role: "Software Engineer",
    salary: 75000.5,
    agencyId: 1000,
    attendance: [
      {
        date: "2025-09-05",
        status: "Absent",
        timeIn: "12:00 AM",
        timeOut: "--",
        workHours: 0,
        fn: "Absent",
        an: "Absent",
      },
      {
        date: "2025-09-06",
        status: "Absent",
        timeIn: "--",
        timeOut: "--",
        workHours: 0,
        fn: "Absent",
        an: "Absent",
      },
    ],
  },
];
