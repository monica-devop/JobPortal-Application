const jobs = [
  {
    id: 1,
    title: "Data Structures",
    company: "Tech Academy",
    description: "Learn arrays, linked lists, stacks, queues, trees and graphs with practical coding problems.",
    requirements: "Basic programming in C/C++ or Java",
    salary: "Certificate + Placement Assistance"
  },
  {
    id: 2,
    title: "Algorithms",
    company: "Code Institute",
    description: "Master searching, sorting, dynamic programming and greedy algorithms.",
    requirements: "Knowledge of Data Structures",
    salary: "Advanced Algorithm Certification"
  },
  {
    id: 3,
    title: "Operating Systems",
    company: "System School",
    description: "Understand processes, memory management, scheduling and file systems.",
    requirements: "Basic Computer Architecture",
    salary: "Industry Recognized Certificate"
  },
  {
    id: 4,
    title: "Database Management Systems",
    company: "DataPro Academy",
    description: "Learn SQL, normalization, transactions and database design.",
    requirements: "Basic programming knowledge",
    salary: "SQL + DBMS Certification"
  },
  {
    id: 5,
    title: "Computer Networks",
    company: "NetTech",
    description: "Study network layers, protocols, routing, and security fundamentals.",
    requirements: "Basic understanding of OS",
    salary: "Networking Certificate"
  },
  {
    id: 6,
    title: "Machine Learning",
    company: "AI Labs",
    description: "Implement supervised and unsupervised learning models using Python.",
    requirements: "Python + Basic Statistics",
    salary: "ML Professional Certificate"
  },
  {
    id: 7,
    title: "Artificial Intelligence",
    company: "Future Tech",
    description: "Explore intelligent agents, search algorithms and AI problem solving.",
    requirements: "Data Structures + Python",
    salary: "AI Specialist Certificate"
  },
  {
    id: 8,
    title: "Cyber Security",
    company: "SecureNet",
    description: "Learn ethical hacking, cryptography and network defense techniques.",
    requirements: "Basic Networking Knowledge",
    salary: "Cyber Security Certification"
  },
  {
    id: 9,
    title: "Cloud Computing",
    company: "CloudX",
    description: "Hands-on with AWS, Azure and cloud deployment models.",
    requirements: "Basic Networking + Linux",
    salary: "Cloud Practitioner Certificate"
  },
  {
    id: 10,
    title: "DevOps Engineering",
    company: "DevOps Hub",
    description: "Learn CI/CD, Docker, Kubernetes and automation pipelines.",
    requirements: "Basic Linux Knowledge",
    salary: "DevOps Engineer Certificate"
  },
  {
    id: 11,
    title: "Full Stack Development",
    company: "WebPro",
    description: "Build complete web apps using React, Node.js and MongoDB.",
    requirements: "HTML, CSS, JavaScript",
    salary: "Full Stack Developer Certificate"
  },
  {
    id: 12,
    title: "Frontend Development",
    company: "UI School",
    description: "Create responsive UI using React, CSS and modern JS.",
    requirements: "Basic HTML & CSS",
    salary: "Frontend Developer Certification"
  },
  {
    id: 13,
    title: "Backend Development",
    company: "ServerSide",
    description: "Develop scalable backend APIs using Node.js and Express.",
    requirements: "JavaScript Knowledge",
    salary: "Backend Developer Certificate"
  },
  {
    id: 14,
    title: "React Development",
    company: "React Labs",
    description: "Master hooks, routing, state management and modern React patterns.",
    requirements: "JavaScript Fundamentals",
    salary: "React Specialist Certification"
  },
  {
    id: 15,
    title: "Node.js Development",
    company: "Node School",
    description: "Build REST APIs and real-time apps with Node.js.",
    requirements: "JavaScript + Basic Backend",
    salary: "Node Developer Certificate"
  }
];

const extraCourses = [
  "Python Programming","Java Programming","C++ Programming","Software Engineering",
  "System Design","Blockchain Technology","Internet of Things","Big Data Analytics",
  "Data Science","Deep Learning","Natural Language Processing","Computer Architecture",
  "Compiler Design","Distributed Systems","Mobile App Development","Android Development",
  "iOS Development","UI/UX Design","Microservices Architecture","REST API Development",
  "GraphQL Development","Docker & Kubernetes","Linux Administration","Ethical Hacking",
  "Penetration Testing","Quantum Computing","Embedded Systems","Robotics Programming",
  "Game Development","Augmented Reality","Virtual Reality","Web Security",
  "Software Testing","Agile & Scrum","Project Management"
];

extraCourses.forEach((course, index) => {
  jobs.push({
    id: jobs.length + 1,
    title: course,
    company: "Advanced Tech Institute",
    description: `Comprehensive training in ${course} with real-world projects and case studies.`,
    requirements: "Basic programming knowledge",
    salary: `${course} Professional Certificate`
  });
});

export default jobs;
