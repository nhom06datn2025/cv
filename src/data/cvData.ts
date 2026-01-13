
export const cvData = {
    personalInfo: {
        name: "Nguyễn Văn Đức",
        role: "Fresher IoT Firmware Engineer",
        email: "ducn47232@gmail.com",
        phone: "0359557422",
        location: "Hà Đông, Hà Nội",
        about: "Sinh viên năm cuối chuyên ngành Hệ thống nhúng IoT, định hướng trở thành kỹ sư firmware IoT chuyên sâu. Có kinh nghiệm thực tế với ESP32/STM32, phát triển firmware, thiết kế mạch và triển khai hệ thống IoT sử dụng MQTT, UART, I2C, SPI, Zigbee.",
        socials: {
            github: "https://github.com/ducnguyen1224",
            linkedin: "#", // Placeholder as not provided
            website: "#"
        },
        avatar: "/assets/profile-pic.png"
    },
    education: [
        {
            id: 1,
            school: "Học viện Công nghệ Bưu chính Viễn thông (PTIT)",
            degree: "Kỹ thuật Điện tử Viễn thông",
            period: "2021 – 2026",
            description: "GPA: 2.85 / 4.0"
        }
    ],
    skills: [
        { name: "Vi điều khiển (ESP32/STM32)", level: 90 },
        { name: "Firmware (ESP-IDF, FreeRTOS)", level: 85 },
        { name: "Giao thức (MQTT, UART, SPI)", level: 85 },
        { name: "Thiết kế mạch (Altium/Proteus)", level: 80 },
        { name: "Ngôn ngữ C/C++", level: 90 }
    ],
    experience: [
        {
            id: 1,
            role: "Thực tập sinh Firmware IoT",
            company: "Công ty Cổ phần NextX",
            period: "04/2024 – 01/2025",
            description: [
                "Phát triển firmware công tắc thông minh (ESP32 + MQTT)",
                "Thiết kế mạch Altium",
                "Giao tiếp UART/I2C/SPI",
                "Debug và tối ưu hệ thống"
            ]
        },
        {
            id: 2,
            role: "Thực tập sinh Hệ thống IoT",
            company: "Công ty Cổ phần Phát triển và Ứng dụng Xanh VIETSET",
            period: "02/2025 – 09/2025",
            description: [
                "Phát triển firmware thu thập dữ liệu",
                "Thiết kế luồng dữ liệu IoT",
                "Tham gia dự án hệ thống soát vé tự động (RFID, Relay)"
            ]
        }
    ],
    projects: [
        {
            id: 1,
            title: "Trạm đổi pin thông minh (Đồ án)",
            description: "Hệ thống đổi pin xe điện tự động. Firmware điều khiển phân tán, CAN Bus, MQTT JSON, xác thực RFID.",
            tech: ["ESP32", "C/C++", "CAN Bus", "MQTT"],
            link: "#",
            videoUrl: "https://www.youtube.com/watch?v=fjnGv_UOxS0",
            docsUrl: "https://drive.google.com/drive/folders/1pKy92YS2EP4NvLl1VKivGMV1BfycF7-y",
            image: "https://images.unsplash.com/photo-1558402529-d2638a7023e9?q=80&w=1000&auto=format&fit=crop"
        },
        {
            id: 2,
            title: "SMART GREENHOUSE - Nhà kính thông minh",
            description: "Giám sát và điều khiển nhiệt độ, độ ẩm môi trường cây trồng qua nền tảng web. Đóng vai trò phát triển firmware ESP32 và thiết kế luồng dữ liệu IoT.",
            tech: ["ESP-IDF", "MQTT", "Node.js", "ReactJS", "MySQL"],
            link: "#",
            videoUrl: "https://drive.google.com/drive/folders/1-9BstCUdpQuOClgxFZBolNWo4UBGZGAZ?usp=sharing",
            docsUrl: "https://drive.google.com/drive/folders/1k_uKjBaL5FRidFqkCSHtJ5hAihbT0-vN",
            image: "/assets/greenhouse.png"
        },
        {
            id: 3,
            title: "HỆ THỐNG BÁO CHÁY NHÀ THÔNG MINH",
            description: "Hệ thống phát hiện cháy sớm và cảnh báo từ xa. Nhận diện khói, gửi cảnh báo qua mạng.",
            tech: ["ESP32", "MQTT"],
            link: "#",
            image: "/assets/fire-alarm.png"
        },
        {
            id: 4,
            title: "DỰ ĐOÁN NGUY CƠ TIỂU ĐƯỜNG",
            description: "Xây dựng mô hình dự đoán dựa trên dữ liệu y tế sử dụng thuật toán Random Forest.",
            tech: ["Python", "scikit-learn", "pandas", "NumPy", "Random Forest"],
            link: "#",
            docsUrl: "https://drive.google.com/drive/folders/1mxh0nbhNzQ8WYeX0y-954O37rFVpiiig",
            image: "/assets/ai-project.png"
        }
    ],
    research: [
        {
            id: 1,
            title: "HỆ THỐNG XÁC THỰC ẨN DANH TRONG IoT",
            role: "Nghiên cứu viên",
            period: "2025",
            description: "Nghiên cứu và triển khai xác thực bảo mật cho thiết bị IoT. Sử dụng thuật toán Plonk, Groth16 trên Raspberry Pi 5 & NodeJS.",
            image: "/assets/research-diagram-v2.png"
        }
    ],
    certificates: [
        "TOEIC 550 (04/2022)",
        "Ericsson Educate – IoT Essentials (11/2024)",
        "Big Data – PTIT & Samsung (12/2023)"
    ],
    objectives: [
        "Phát triển firmware và hệ thống nhúng trong các thiết bị IoT thông minh.",
        "Làm chủ truyền thông thiết bị (MQTT, UART, SPI, Zigbee, CAN Bus).",
        "Tối ưu hiệu năng firmware, quản lý bộ nhớ và debug hệ thống thực tế."
    ]
};
