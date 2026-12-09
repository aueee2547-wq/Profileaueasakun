/**
 * Portfolio Data Configuration (Bilingual: TH / EN)
 * ข้อมูลส่วนตัว โครงงาน ประสบการณ์ฝึกงาน การศึกษา ฝึกอบรม คุณวุฒิวิชาชีพ และทักษะ
 */
window.PORTFOLIO_DATA = {
  profile: {
    initials: "AW",
    nameTh: "เอื้อสกุล วรรณสาร",
    nameEn: "Aueasakun Wannasan",
    roleTh: "วิศวกรเมคคาทรอนิกส์และหุ่นยนต์",
    roleEn: "Mechatronics & Robotics Engineer",
    taglineTh:
      "ออกแบบและพัฒนาระบบอัตโนมัติ ฮาร์ดแวร์ IoT งานเขียนแบบ 3 มิติ งานตรวจวัดและบำรุงรักษาเครื่องจักร รวมถึงงานทดสอบอิเล็กทรอนิกส์ ตั้งแต่ต้นแบบจนถึงการใช้งานจริง",
    taglineEn:
      "Designing and maintaining automation systems, Industrial IoT hardware, 3D CAD enclosures, machine diagnostics, and electronics testing — from prototype to field reliability.",
    bioTh:
      "สำเร็จการศึกษาระดับปริญญาตรี สาขาวิชาวิศวกรรมเมคคาทรอนิกส์ คณะวิศวกรรมศาสตร์ มหาวิทยาลัยเทคโนโลยีราชมงคลอีสาน วิทยาเขตขอนแก่น มีประสบการณ์ฝึกงานด้านการทดสอบอุปกรณ์อิเล็กทรอนิกส์ในฝ่าย R&D งานซ่อมบำรุงเครื่องจักรอุตสาหกรรม และงานอิเล็กทรอนิกส์ พร้อมทั้งผ่านการรับรองคุณวุฒิวิชาชีพระดับ 3 และระดับ 4 ด้านหุ่นยนต์และระบบอัตโนมัติ รวมถึงการอบรม IIoT และ Finite State Machine",
    bioEn:
      "Mechatronics Engineering graduate from RMUTI Khon Kaen Campus with hands-on internship experience in R&D electronics testing, industrial machine maintenance, and circuit repair. Certified at TPQI Level 3 (Robotics) and Level 4 (Manufacturing Systems Integration), with formal training in Industrial IoT and Finite State Machine control.",
    locationTh: "74 ม.1 ต.อาฮี อ.ท่าลี่ จ.เลย 42140",
    locationEn: "74 Moo 1, Ahi, Tha Li, Loei 42140, Thailand",
    phone: "094-718-5893",
    phoneRaw: "0947185893",
    email: "aue142loei@gmail.com",
    availabilityTh: "พร้อมเริ่มงานทันที",
    availabilityEn: "Available for opportunities",
    // ใส่ลิงก์เว็บ Portfolio จริงหลังเปิด GitHub Pages (เช่น https://username.github.io/portfolio/)
    publicUrl: ""
  },

  highlights: [
    {
      value: "ระดับ 3–4",
      valueEn: "Level 3–4",
      labelTh: "คุณวุฒิวิชาชีพหุ่นยนต์ & อัตโนมัติ",
      labelEn: "TPQI Robotics & Automation Certs"
    },
    {
      value: "5 หลักสูตร",
      valueEn: "5 Courses",
      labelTh: "การอบรม IIoT / FSM / เมคคาทรอนิกส์",
      labelEn: "IIoT, FSM & Mechatronics Training"
    },
    {
      value: "20 เดือน",
      valueEn: "20 Mos",
      labelTh: "ประสบการณ์ฝึกงานอุตสาหกรรม & R&D",
      labelEn: "Industrial & R&D Internship"
    },
    {
      value: "3.42",
      labelTh: "เกรดเฉลี่ย วศ.บ. (GPAX)",
      labelEn: "B.Eng. GPAX"
    }
  ],

  categories: [
    { id: "all", labelTh: "ทั้งหมด", labelEn: "All" },
    { id: "iot", labelTh: "IoT & Embedded", labelEn: "IoT & Embedded" },
    { id: "automation", labelTh: "ระบบอัตโนมัติ & นิวเมติกส์", labelEn: "Automation & Pneumatics" },
    { id: "hardware", labelTh: "ฮาร์ดแวร์ & ทดสอบ", labelEn: "Hardware & Testing" }
  ],

  projects: [
    {
      id: "iot-temp-monitor",
      category: "iot",
      levelTh: "โครงงานระดับปริญญาตรี",
      levelEn: "Bachelor's Project",
      year: "2025 – 2026",
      titleTh: "ระบบเซนเซอร์วัดอุณหภูมิและแสดงผลเรียลไทม์ผ่าน IoT",
      titleEn: "Real-Time Temperature Monitoring System via IoT",
      summaryTh:
        "ชุดเซนเซอร์วัดอุณหภูมิแบบไร้สายด้วย ESP32 และ DHT11 ส่งข้อมูลผ่านโปรโตคอล MQTT ไปยัง Raspberry Pi เพื่อแสดงผลบนหน้าจอมอนิเตอร์และบันทึก Log อัตโนมัติ",
      summaryEn:
        "Wireless temperature sensing node built with ESP32 and DHT11, streaming real-time readings via MQTT to a Raspberry Pi dashboard with automated logging.",
      tags: ["ESP32", "Raspberry Pi", "MQTT", "Python", "DHT11", "SolidWorks"],
      metrics: [
        { labelTh: "ระยะทดสอบไร้สาย", labelEn: "Wireless Range", value: "0 – 50 m" },
        { labelTh: "ทดสอบต่อเนื่อง", labelEn: "Endurance Test", valueTh: "11 วัน", valueEn: "11 Days" },
        { labelTh: "รอบบันทึกข้อมูล", labelEn: "Log Interval", valueTh: "ทุก 30 นาที", valueEn: "Every 30 min" }
      ],
      detailsTh: [
        "ออกแบบชุดวัดอุณหภูมิด้วยบอร์ด ESP32 เชื่อมต่อเซนเซอร์ DHT11 และเขียนเฟิร์มแวร์ส่งข้อมูลผ่าน Wi-Fi ด้วยโปรโตคอล MQTT",
        "พัฒนาฝั่งรับข้อมูลบน Raspberry Pi ด้วย Python เพื่อแสดงผลค่าอุณหภูมิแบบเรียลไทม์บนหน้าจอมอนิเตอร์ พร้อมบันทึกไฟล์ข้อมูล (Data Logging) ทุกๆ 30 นาที",
        "ออกแบบเคสป้องกันด้วย SolidWorks และขึ้นรูปด้วยเครื่องพิมพ์ 3 มิติ เพื่อใช้งานภาคสนาม",
        "ดำเนินการทดสอบเสถียรภาพต่อเนื่อง 11 วัน ที่ระยะ 0–50 เมตร เพื่อวิเคราะห์ปัญหาข้อมูลสูญหาย (Data Loss) และการหลุดของการเชื่อมต่อ"
      ],
      detailsEn: [
        "Built a wireless temperature sensing unit using ESP32 and DHT11, transmitting telemetry over Wi-Fi using the MQTT protocol.",
        "Developed a Python receiver and monitor dashboard on Raspberry Pi with automated log file storage every 30 minutes.",
        "Designed custom protective enclosures in SolidWorks and fabricated parts via 3D printing.",
        "Executed an 11-day continuous field reliability test across 0–50 meters to analyze data loss and connection drop patterns."
      ],
      accent: "#1d4ed8",
      icon: "iot",
      image: ""
    },
    {
      id: "conveyor-sorter",
      category: "automation",
      levelTh: "โครงงานระดับ ปวส.",
      levelEn: "High Vocational Project",
      year: "2023 – 2024",
      titleTh: "เครื่องสายพานลำเลียงคัดแยกโลหะและอโลหะอัตโนมัติ",
      titleEn: "Automated Metal & Non-Metal Conveyor Sorting Machine",
      summaryTh:
        "ระบบสายพานคัดแยกชิ้นงานอัตโนมัติโดยใช้เซนเซอร์ตรวจจับ 2 ชนิด ร่วมกับกระบอกสูบนิวเมติกส์ในการผลักคัดแยกชิ้นงานตามประเภทวัสดุ",
      summaryEn:
        "Automated conveyor sorting system combining dual proximity sensors and a pneumatic pusher actuator to separate metal and non-metal workpieces.",
      tags: ["Pneumatic System", "Inductive Sensor", "Capacitive Sensor", "Automation", "Control Wiring"],
      metrics: [
        { labelTh: "การตรวจจับ", labelEn: "Detection", valueTh: "เซนเซอร์ 2 ชนิด", valueEn: "Dual Sensors" },
        { labelTh: "ชุดขับคัดแยก", labelEn: "Actuator", valueTh: "นิวเมติกส์ลม", valueEn: "Pneumatic Pusher" },
        { labelTh: "ประเภทชิ้นงาน", labelEn: "Target", valueTh: "โลหะ / อโลหะ", valueEn: "Metal / Non-Metal" }
      ],
      detailsTh: [
        "ออกแบบโครงสร้างและติดตั้งระบบสายพานลำเลียงสำหรับคัดแยกชิ้นงานโลหะและอโลหะ",
        "ติดตั้งและปรับตั้งเซนเซอร์ตรวจจับ 2 ตัว แยกการตรวจจับวัตถุโลหะและอโลหะอย่างแม่นยำ",
        "ออกแบบวงจรควบคุมระบบนิวเมติกส์ลมเพื่อสั่งกระบอกสูบผลักคัดแยกชิ้นงานออกจากสายพานตามสัญญาณเซนเซอร์"
      ],
      detailsEn: [
        "Constructed a conveyor belt sorting mechanism for classifying metallic and non-metallic parts.",
        "Integrated two distinct sensors to accurately differentiate metal and non-metal objects on the line.",
        "Implemented a pneumatic pusher control system triggered by sensor signals to divert sorted parts off the conveyor."
      ],
      accent: "#0f766e",
      icon: "automation",
      image: ""
    },
    {
      id: "ozone-sterilizer",
      category: "hardware",
      levelTh: "โครงงานระดับ ปวช.",
      levelEn: "Vocational Project",
      year: "2020 – 2022",
      titleTh: "ตู้อบโอโซนฆ่าเชื้อโรค",
      titleEn: "Ozone Sterilization Cabinet",
      summaryTh:
        "ออกแบบและประกอบตู้อบโอโซนสำหรับฆ่าเชื้อโรค พร้อมระบบควบคุมการทำงานและทดสอบประสิทธิภาพการฆ่าเชื้อได้ถึง 98.99%",
      summaryEn:
        "Designed and fabricated an ozone sterilization cabinet achieving a 98.99% disinfection rate.",
      tags: ["Circuit Design", "Soldering", "Ozone Generator", "Hardware Fabrication"],
      metrics: [
        { labelTh: "ประสิทธิภาพฆ่าเชื้อ", labelEn: "Disinfection Rate", value: "98.99%" },
        { labelTh: "ระดับโครงงาน", labelEn: "Level", valueTh: "ปวช. อิเล็กทรอนิกส์", valueEn: "Vocational" }
      ],
      detailsTh: [
        "ออกแบบวงจรไฟฟ้าและระบบควบคุมการทำงานของชุดกำเนิดโอโซนภายในตู้อบ",
        "ประกอบและบัดกรีชุดควบคุม พร้อมทดสอบการทำงานจริงเพื่อความปลอดภัยและความเสถียร",
        "ผ่านการทดสอบประสิทธิภาพในการฆ่าเชื้อโรคได้สูงถึง 98.99%"
      ],
      detailsEn: [
        "Designed the electrical circuit and control timing for the internal ozone generation unit.",
        "Assembled, wired, and soldered the hardware enclosure with safety verification.",
        "Validated disinfection performance achieving a 98.99% sterilization rate."
      ],
      accent: "#0369a1",
      icon: "hardware",
      image: ""
    },
    {
      id: "delta-psu-testing",
      category: "hardware",
      levelTh: "ประสบการณ์ฝึกงาน R&D",
      levelEn: "R&D Internship",
      year: "2026 (8 เดือน / 8 Mos)",
      titleTh: "การทดสอบชุดจ่ายไฟ (PSU) และชิ้นส่วน CBU — Delta Electronics",
      titleEn: "PSU & CBU Hardware Testing — Delta Electronics (R&D TE CDBU)",
      summaryTh:
        "สนับสนุนทีมวิศวกรทดสอบในฝ่าย R&D ตรวจวัดสัญญาณเซนเซอร์ วิเคราะห์ความสมบูรณ์ของสัญญาณ และบันทึกผลการทดสอบชุดจ่ายไฟ",
      summaryEn:
        "Supported R&D test engineers in validating Power Supply Units (PSU) and CBU components, measuring sensor outputs, and verifying signal integrity.",
      tags: ["PSU Testing", "Signal Integrity", "Sensor Measurement", "R&D QA"],
      metrics: [
        { labelTh: "หน่วยงาน", labelEn: "Department", value: "R&D TE CDBU" },
        { labelTh: "ระยะเวลา", labelEn: "Duration", valueTh: "8 เดือน", valueEn: "8 Months" }
      ],
      detailsTh: [
        "ช่วยวิศวกรทดสอบการทำงานของชุดจ่ายไฟ (PSU) และชิ้นส่วน CBU ตามขั้นตอนมาตรฐาน",
        "ตรวจวัดค่าจากเซนเซอร์ จดบันทึกข้อมูลการทดสอบอย่างเป็นระบบ และตรวจสอบความสมบูรณ์ของสัญญาณ"
      ],
      detailsEn: [
        "Assisted senior test engineers in evaluating Power Supply Units (PSU) and CBU assemblies.",
        "Measured sensor outputs, logged diagnostic test data, and checked signal integrity."
      ],
      accent: "#1e3a8a",
      icon: "testing",
      image: ""
    }
  ],

  experience: [
    {
      roleTh: "นักศึกษาฝึกงาน (Test Engineering Intern)",
      roleEn: "Test Engineering Intern",
      org: "Delta Electronics (Thailand) PCL | R&D TE CDBU",
      periodTh: "ก.ค. 2569 (8 เดือน)",
      periodEn: "Jul 2026 (8 Months)",
      bulletsTh: [
        "ช่วยวิศวกรทดสอบการทำงานของชุดจ่ายไฟ (PSU) และชิ้นส่วน CBU",
        "วัดค่าจากเซนเซอร์ จดบันทึกข้อมูลการทดสอบ และตรวจเช็คความสมบูรณ์ของสัญญาณ"
      ],
      bulletsEn: [
        "Assisted senior engineers in testing Power Supply Units (PSU) and CBU components.",
        "Measured sensor outputs, recorded diagnostic data, and checked signal integrity."
      ]
    },
    {
      roleTh: "นักศึกษาฝึกงานช่างเทคนิควิศวกรรม (Engineering Technician Intern)",
      roleEn: "Engineering Technician Intern",
      org: "Engineering Technology Maintenance Service Co., Ltd.",
      periodTh: "10 เดือน",
      periodEn: "10 Months",
      bulletsTh: [
        "ฝึกงานซ่อมบำรุงและตรวจแก้ปัญหาของระบบเมคคาทรอนิกส์ในโรงงานอุตสาหกรรม",
        "ช่วยงานบำรุงรักษาตามรอบ (PM) ตรวจเช็คตู้ควบคุมไฟฟ้า และซ่อมอุปกรณ์ฮาร์ดแวร์"
      ],
      bulletsEn: [
        "Maintained and troubleshot industrial mechatronic systems across a 10-month placement.",
        "Supported preventive maintenance (PM), electrical control panel checks, and hardware repairs."
      ]
    },
    {
      roleTh: "นักศึกษาฝึกงานช่างอิเล็กทรอนิกส์ (Electronics Technician Intern)",
      roleEn: "Electronics Technician Intern",
      org: "ร้านท่าลี่จานดาวเทียม จ.เลย",
      orgEn: "Tha Li Satellite Dish Shop — Loei",
      periodTh: "2 เดือน",
      periodEn: "2 Months",
      bulletsTh: [
        "ติดตั้งจานดาวเทียม ปรับจูนสัญญาณ RF เดินสาย และซ่อมแผงวงจรเครื่องรับสัญญาณ"
      ],
      bulletsEn: [
        "Installed satellite dishes, tuned RF signals, ran wiring, and repaired receiver circuit boards."
      ]
    }
  ],

  education: [
    {
      degreeTh: "ปริญญาตรี (จบการศึกษา) — สาขาวิชาวิศวกรรมเมคคาทรอนิกส์",
      degreeEn: "Bachelor's Degree (Graduated) — Mechatronics Engineering",
      facultyTh: "คณะวิศวกรรมศาสตร์",
      facultyEn: "Faculty of Engineering",
      schoolTh: "มหาวิทยาลัยเทคโนโลยีราชมงคลอีสาน (วิทยาเขตขอนแก่น)",
      schoolEn: "Rajamangala University of Technology Isan (Khon Kaen Campus)",
      periodTh: "จบการศึกษา (GPAX 3.42)",
      periodEn: "Graduated (GPAX 3.42)",
      gpax: "3.42"
    },
    {
      degreeTh: "อาชีวศึกษา ปวส. — สาขาวิชาเมคคาทรอนิกส์และหุ่นยนต์",
      degreeEn: "High Vocational Certificate — Mechatronics and Robotics",
      facultyTh: "คณะเมคคาทรอนิกส์",
      facultyEn: "Department of Mechatronics",
      schoolTh: "วิทยาลัยเทคนิคเลย",
      schoolEn: "Loei Technical College",
      periodTh: "จบการศึกษา 2567",
      periodEn: "Graduated 2024",
      gpax: "3.56"
    },
    {
      degreeTh: "อาชีวศึกษา ปวช. — สาขาวิชาอิเล็กทรอนิกส์",
      degreeEn: "Vocational Certificate — Electronics",
      facultyTh: "คณะอิเล็กทรอนิกส์",
      facultyEn: "Department of Electronics",
      schoolTh: "วิทยาลัยเทคนิคเลย",
      schoolEn: "Loei Technical College",
      periodTh: "จบการศึกษา 2565",
      periodEn: "Graduated 2022",
      gpax: "3.69"
    }
  ],

  certifications: [
    {
      branchTh: "สาขาวิชาชีพหุ่นยนต์และระบบอัตโนมัติ — สาขาหุ่นยนต์",
      branchEn: "Robotics & Automation — Robotics Branch",
      titleTh: "อาชีพช่างควบคุมหุ่นยนต์ ระดับ 3",
      titleEn: "Robot Operator / Controller — Level 3",
      level: "Level 3"
    },
    {
      branchTh: "สาขาวิชาชีพหุ่นยนต์และระบบอัตโนมัติ — สาขาระบบอัตโนมัติ",
      branchEn: "Robotics & Automation — Automation Branch",
      titleTh: "อาชีพนักบูรณาการระบบการผลิต ระดับ 4",
      titleEn: "Manufacturing System Integrator — Level 4",
      level: "Level 4"
    }
  ],

  trainings: [
    {
      titleTh: "ช่างเมคคาทรอนิกส์และหุ่นยนต์อุตสาหกรรม ระดับ 1",
      titleEn: "Industrial Mechatronics & Robotics Technician — Level 1",
      hoursTh: "หลักสูตรมาตรฐานฝีมือแรงงาน",
      hoursEn: "Standard Certification"
    },
    {
      titleTh: "เทคโนโลยีเมคคาทรอนิกส์และหุ่นยนต์อุตสาหกรรม ระดับ 1",
      titleEn: "Industrial Mechatronics & Robotics Technology — Level 1",
      hoursTh: "30 ชั่วโมง",
      hoursEn: "30 Hours"
    },
    {
      titleTh: "การออกแบบโปรแกรมควบคุมระบบอัตโนมัติและเมคคาทรอนิกส์ (ไฟไนต์สเตตแมชชีน)",
      titleEn: "Automation & Mechatronics Control Programming — Finite State Machine",
      hoursTh: "30 ชั่วโมง",
      hoursEn: "30 Hours"
    },
    {
      titleTh: "การใช้เทคโนโลยี Industrial Internet of Things ในงานอุตสาหกรรม ระดับ 2",
      titleEn: "Industrial Internet of Things (IIoT) in Industry — Level 2",
      hoursTh: "30 ชั่วโมง",
      hoursEn: "30 Hours"
    },
    {
      titleTh: "การใช้เทคโนโลยี Industrial Internet of Things ในงานอุตสาหกรรม ระดับ 1",
      titleEn: "Industrial Internet of Things (IIoT) in Industry — Level 1",
      hoursTh: "30 ชั่วโมง",
      hoursEn: "30 Hours"
    }
  ],

  proficiencySkills: [
    {
      groupTh: "ทักษะความรู้ตามสายอาชีพ",
      groupEn: "Core Vocational & Diagnostic Skills",
      items: [
        { nameTh: "ทักษะการใช้เครื่องมือวัด", nameEn: "Measuring Instruments", levelTh: "ดี", levelEn: "Good", tone: "good" },
        { nameTh: "ทักษะการใช้โปรแกรม Microsoft", nameEn: "Microsoft Office Suite", levelTh: "ดี", levelEn: "Good", tone: "good" },
        { nameTh: "ทักษะการใช้เครื่อง Alignment", nameEn: "Shaft Alignment Machine", levelTh: "ปานกลาง", levelEn: "Intermediate", tone: "mid" },
        { nameTh: "ทักษะการใช้เครื่องวัด Vibration", nameEn: "Vibration Analyzer", levelTh: "ปานกลาง", levelEn: "Intermediate", tone: "mid" },
        { nameTh: "ทักษะการใช้เครื่อง Dynamic Balance", nameEn: "Dynamic Balancing Machine", levelTh: "ปานกลาง", levelEn: "Intermediate", tone: "mid" }
      ]
    },
    {
      groupTh: "ทักษะด้านดิจิทัลและการพิมพ์",
      groupEn: "Digital & Typing Skills",
      items: [
        { nameTh: "การใช้สื่อโซเชียลและเครื่องมือดิจิทัล", nameEn: "Social & Digital Tools", levelTh: "ดี", levelEn: "Good", tone: "good" },
        { nameTh: "ทักษะการพิมพ์ภาษาไทย", nameEn: "Thai Typing Speed", levelTh: "35 คำ/นาที", levelEn: "35 WPM", tone: "info" },
        { nameTh: "ทักษะการพิมพ์ภาษาอังกฤษ", nameEn: "English Typing Speed", levelTh: "25 คำ/นาที", levelEn: "25 WPM", tone: "info" }
      ]
    },
    {
      groupTh: "ทักษะด้านภาษา",
      groupEn: "Language Proficiency",
      items: [
        { nameTh: "ภาษาไทย (ฟัง / พูด)", nameEn: "Thai (Listening / Speaking)", levelTh: "ดีเยี่ยม", levelEn: "Fluent", tone: "excellent" },
        { nameTh: "ภาษาไทย (อ่าน / เขียน)", nameEn: "Thai (Reading / Writing)", levelTh: "ดี", levelEn: "Good", tone: "good" },
        { nameTh: "ภาษาอังกฤษ (ฟัง / พูด / อ่าน / เขียน)", nameEn: "English (4 Skills)", levelTh: "เริ่มต้น", levelEn: "Basic", tone: "basic" }
      ]
    }
  ],

  skillGroups: [
    {
      titleTh: "ไมโครคอนโทรลเลอร์ & IoT",
      titleEn: "Microcontrollers & IoT",
      items: ["ESP32", "Raspberry Pi", "Arduino", "MQTT Protocol", "Industrial IoT (IIoT)", "Wi-Fi Telemetry", "Serial Comm", "DHT11 Sensors"]
    },
    {
      titleTh: "โปรแกรม & เขียนแบบ 3 มิติ",
      titleEn: "Programming & 3D CAD",
      items: ["PLC Programming", "Finite State Machine", "Python", "C / C++", "SolidWorks (3D & Enclosure)", "Cura Slicer"]
    },
    {
      titleTh: "เครื่องจักร งานช่าง & ทดสอบ",
      titleEn: "Machinery, Hardware & Testing",
      items: ["Pneumatic Systems", "Alignment / Vibration / Balance", "3D Printing (PETG/ABS/Resin)", "Circuit Design", "Soldering", "Data Loss Analysis", "PSU & Signal Check"]
    }
  ]
};
