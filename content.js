/* ==========================================================
   EDIT YOUR PORTFOLIO HERE
   Everything on the site is read from this one file.
   - Change text, add/remove items inside the [ ] lists.
   - Keep the commas and quotes exactly as they are.
   - Save, refresh the page, done. No other file needs touching.
   ========================================================== */

window.SITE = {
  // ---------- Identity ----------
  name: "Shivani Rajalakshmi K",
  roleLine: "Computer Science Undergraduate · Full-Stack Developer · Patent Author",
  roleBase: "Computer Science Undergraduate",
  // These words type themselves out one after another on the first screen.
  roles: ["Full-Stack Developer", "Software Tester", "Mobile App Developer", "Patent Author"],
  availability: "Open to opportunities · Graduating 2027",
  headline:
    "I build reliable web and mobile software, test it until it behaves, and explain it clearly to the people who use it.",
  location: "Trichy, Tamil Nadu, India",
  photo: "assets/shivani.jpg",
  // Small floating tags around your photo. Colors: "sun", "coral", "blue", "mint".
  floatChips: [
    { text: "Published patent", color: "sun" },
    { text: "Java · JavaScript · SQL", color: "coral" },
    { text: "B.E. CSE · Class of 2027", color: "blue" }
  ],

  // ---------- Contact ----------
  email: "shivanirajalakshmik@gmail.com",
  phone: "",
  showPhone: false, // set to true (and fill in phone above) to show a phone number on the site
  linkedin: "https://www.linkedin.com/in/shivani-karthikeyan-400508283/",
  github: "https://github.com/shivani-rajalakshmi",
  // Your resume PDF sits in this folder. To use a newer one, replace the file (or change the name here).
  // Leave it empty ("") and the Resume button is hidden automatically.
  resumeUrl: "Shivani_Rajalakshmi_K_Resume.pdf",

  // ---------- Numbers shown on the first screen ----------
  stats: [
    { value: "8.07", label: "CGPA (B.E. CSE)" },
    { value: "1", label: "Patent published" },
    { value: "2", label: "Internships" },
    { value: "3rd", label: "Code debugging contest" }
  ],

  // ---------- About ----------
  about: [
    "I'm a final-year Computer Science student at M. Kumarasamy College of Engineering, with strong foundations in data structures, algorithms, object-oriented programming and databases.",
    "I like the whole life of a feature: building it with Java, JavaScript, SQL and Flutter, testing and debugging it, and documenting it so the next person can pick it up. I enjoy working in Agile teams and I'm comfortable speaking up, explaining and presenting."
  ],

  education: [
    {
      place: "M. Kumarasamy College of Engineering",
      detail: "B.E., Computer Science and Engineering",
      years: "2023 – 2027",
      score: "CGPA 8.07 / 10"
    },
    {
      place: "Lakshmi Matriculation Higher Secondary School",
      detail: "Higher Secondary Education",
      years: "2023",
      score: "91.5%"
    }
  ],

  interests: [
    "Software Development",
    "Full Stack Development",
    "Testing and Debugging",
    "API Integrations"
  ],

  // ---------- Projects (each one is a floor in the Innovation Tower) ----------
  // Add a new { ... } block to add a project. Add  link: "https://..."  to show a "View project" button.
  projects: [
    {
      floor: "Task and Meeting Management System",
      type: "Web", // used by the filter buttons (Web / Mobile / IoT). Use any word you like.
      year: "2026",
      role: "Developer and Tester",
      stack: ["HTML", "CSS", "JavaScript", "MySQL"],
      points: [
        "Built a centralized web platform that automates task scheduling, meeting coordination and activity tracking.",
        "Designed the MySQL-backed data storage and tested features, delivering production-ready modules in an Agile team."
      ]
    },
    {
      floor: "EduGuard",
      type: "Mobile", // used by the filter buttons (Web / Mobile / IoT). Use any word you like.
      year: "2026",
      role: "Developer",
      stack: ["Flutter", "Dart"],
      points: [
        "Designed and developed a mobile app that automatically restricts distracting apps inside predefined campus boundaries.",
        "Implemented location tracking and rule-based app management."
      ]
    },
    {
      floor: "Multi-Hazard Early Warning System",
      type: "IoT", // used by the filter buttons (Web / Mobile / IoT). Use any word you like.
      year: "2026",
      role: "Team project, final year (Phase I)",
      stack: ["ESP32", "IoT sensors", "Wi-Fi", "HC-12 / LoRa"],
      points: [
        "IoT-based dual-mode system for multi-hazard early warning and drainage monitoring, built by a team of four.",
        "Uses rain, water-level, flow and MPU6050 motion sensors on an ESP32, with Wi-Fi as the main link and an HC-12 / LoRa backup."
      ]
    },
    {
      floor: "Temple Dharshan Booking System",
      type: "Web", // used by the filter buttons (Web / Mobile / IoT). Use any word you like.
      year: "2025",
      role: "Developer and Tester",
      stack: ["HTML", "CSS", "PHP", "JavaScript", "MySQL"],
      points: [
        "Built a full-stack platform that lets users reserve temple darshan slots online.",
        "Designed an optimized MySQL schema for efficient booking management and tested the complete booking flow."
      ]
    },
    {
      floor: "College Official Website",
      type: "Web", // used by the filter buttons (Web / Mobile / IoT). Use any word you like.
      year: "2026",
      role: "Developer",
      stack: ["HTML", "CSS", "JavaScript", "Bootstrap"],
      points: [
        "Worked in a cross-functional Agile team to develop and deploy the official college website.",
        "Contribute to ongoing maintenance of the live site used by students and faculty."
      ],
      link: "http://www.mkce.ac.in/",
      linkLabel: "Visit mkce.ac.in"
    }
  ],

  // ---------- Patent (the penthouse of the tower) ----------
  patent: {
    title: "BREATHBAND",
    subtitle: "Context-Aware Wearable Respiratory and Inhaler Safety Monitoring System",
    date: "06 Nov 2026",
    detail: "Published in the Indian Patent Office Journal No. 45/2026 · Application No. 202641130636 A"
  },

  // ---------- Experience ----------
  experience: [
    {
      role: "Web Developer Intern",
      org: "Codec Technologies",
      when: "Mar 2025 – Apr 2025",
      points: [
        "Developed dynamic web application modules using modern web technologies.",
        "Built responsive, reusable UI components with HTML, CSS and JavaScript.",
        "Used Git for version control and collaborative development."
      ]
    },
    {
      role: "Frontend Developer Intern",
      org: "CodSoft",
      when: "Sep 2024 – Nov 2024",
      points: [
        "Built responsive, interactive web pages with HTML, CSS and JavaScript, focused on performance and user experience.",
        "Improved usability and cross-browser compatibility through optimized UI design."
      ]
    },
    {
      role: "Full Stack Developer, Technology Innovation Hub (TIH)",
      org: "M. Kumarasamy College of Engineering",
      when: "Ongoing",
      points: [
        "Selected for the college TIH team.",
        "Contributing to the development and maintenance of college ERP systems and websites."
      ]
    }
  ],

  // ---------- Skills (each group is a building) ----------
  skills: [
    { group: "Languages", items: ["Java", "JavaScript", "SQL", "Dart"] },
    { group: "Backend and APIs", items: ["REST APIs", "JSON", "HTTP", "PHP", "Spring Boot (basics)"] },
    { group: "Databases", items: ["MySQL", "Relational design", "Joins", "Filtering and grouping"] },
    { group: "Web", items: ["HTML", "CSS", "Bootstrap", "React"] },
    { group: "Mobile", items: ["Flutter", "Dart"] },
    { group: "Tools", items: ["Git", "GitHub", "Debugging", "Documentation"] },
    { group: "Core CS", items: ["Data Structures", "Algorithms", "OOP", "Operating Systems", "DBMS", "Software Engineering"] }
  ],

  // ---------- Communication (the Broadcast Tower) ----------
  communication: {
    intro:
      "Good software support and good teamwork both start with clear communication. I'm a confident public speaker who enjoys explaining things simply.",
    languages: [
      { name: "English", level: "Fluent" },
      { name: "Tamil", level: "Native" },
      { name: "Hindi", level: "Conversational" }
    ],
    strengths: ["Public speaking", "Clear written and spoken English", "Problem solving", "Agile teamwork", "Project management"]
  },

  // ---------- City Hall ----------
  achievements: [
    "Secured 3rd place in the CODE CRACKS code debugging competition.",
    "Selected as a Full Stack Developer in the college Technology Innovation Hub (TIH) team.",
    "Contributing to the development and maintenance of college ERP systems and websites."
  ],
  certifications: [
    "AI Ascend 2026 Learning Program, powered by Kyndryl and Amazon Web Services",
    "International Level Bootcamp on Data Structures and Algorithms, DeepTech",
    "NPTEL: Internet of Things (IoT) and Human Computer Interaction"
  ]
};
