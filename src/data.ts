import type { LucideIcon } from "lucide-react";
import { Blocks, BrainCircuit, ChartSpline, MessageSquareText } from "lucide-react";
import type { Language } from "./context/LanguageContext";

export type LocalizedText = Record<Language, string>;

export const personalInfo = {
  name: "Vu Minh Nhat",
  title: "AI Engineer | LLM Engineer",
  email: "nhatvmuet@gmail.com",
  phone: "0336.601.764",
  location: { vi: "Ha Noi, Viet Nam", en: "Hanoi, Vietnam" },
  github: "https://github.com/nhatvmuet",
  linkedin: "https://www.linkedin.com/in/nhatvujr84/",
  kaggle: "https://www.kaggle.com/nhatvmuet",
  cv: "/VuMinhNhat_CV.pdf",
};

export const navItems = [
  { label: { vi: "Gioi thieu", en: "About" }, href: "#about" },
  { label: { vi: "Ky nang", en: "Skills" }, href: "#skills" },
  { label: { vi: "Du an", en: "Projects" }, href: "#projects" },
  { label: { vi: "Kinh nghiem", en: "Experience" }, href: "#experience" },
  { label: { vi: "Lien he", en: "Contact" }, href: "#contact" },
];

export const copy = {
  seo: {
    title: {
      vi: `${personalInfo.name} | Ky su AI & LLM`,
      en: `${personalInfo.name} | AI & LLM Engineer`,
    },
    description: {
      vi: "Portfolio cua Ky su AI/LLM voi kinh nghiem ve LLMs, multi-agent systems, MLOps va nen tang AI san xuat.",
      en: "Portfolio of an AI/LLM Engineer experienced in LLMs, multi-agent systems, MLOps, and production AI platforms.",
    },
  },
  header: {
    homeLabel: { vi: "Ve dau trang", en: "Back to top" },
    navLabel: { vi: "Dieu huong chinh", en: "Main navigation" },
    languageLabel: { vi: "Chuyen sang tieng Anh", en: "Switch to Vietnamese" },
    menuLabel: { vi: "Mo menu", en: "Open menu" },
  },
  hero: {
    badge: {
      vi: "Xay dung nen tang AI san xuat",
      en: "Building production AI platforms",
    },
    typing: {
      vi: `Xin chao, toi la ${personalInfo.name} - ${personalInfo.title}`,
      en: `Hi, I'm ${personalInfo.name} - ${personalInfo.title}`,
    },
    description: {
      vi: "Toi xay dung he thong AI/ML end-to-end: LLM orchestration, semantic retrieval, model serving, MLOps va microservices cho moi truong co luu luong cao.",
      en: "I build end-to-end AI/ML systems: LLM orchestration, semantic retrieval, model serving, MLOps, and microservices for high-throughput environments.",
    },
    projectsCta: { vi: "Xem du an", en: "See projects" },
    cvCta: { vi: "Tai CV", en: "Download CV" },
    profileLabel: { vi: "Anh dai dien AI ML Engineer", en: "AI ML Engineer profile visual" },
  },
  about: {
    eyebrow: { vi: "Gioi thieu", en: "About" },
    title: {
      vi: "Ky su AI/LLM tap trung vao he thong san xuat",
      en: "An AI/LLM engineer focused on production systems",
    },
    paragraphOne: {
      vi: "Toi co hon 2 nam kinh nghiem xay dung va productionize cac he thong AI/ML, chuyen sau ve Large Language Models, kien truc multi-agent va MLOps.",
      en: "I have over 2 years of experience building and productionizing AI/ML systems, specializing in Large Language Models, multi-agent architectures, and MLOps.",
    },
    paragraphTwo: {
      vi: "Toi co kinh nghiem phat trien pipeline ML end-to-end, semantic retrieval, model serving infrastructure va distributed microservices de dua nghien cuu AI thanh giai phap thuc te.",
      en: "I work across end-to-end ML pipelines, semantic retrieval, model serving infrastructure, and distributed microservices to turn AI research into practical systems.",
    },
    strengthsLabel: { vi: "Diem manh", en: "Strengths" },
    stats: [
      {
        title: { vi: "Modeling", en: "Modeling" },
        description: { vi: "ML, DL, LLM va retrieval.", en: "ML, DL, LLMs, and retrieval." },
      },
      {
        title: { vi: "AI Platform", en: "AI Platform" },
        description: { vi: "MLflow, Feature Store, serving.", en: "MLflow, Feature Store, serving." },
      },
      {
        title: { vi: "Distributed systems", en: "Distributed systems" },
        description: { vi: "Kubernetes, queues, microservices.", en: "Kubernetes, queues, microservices." },
      },
    ],
  },
  skills: {
    eyebrow: { vi: "Ky nang", en: "Skills" },
    title: {
      vi: "Stack ky thuat cho AI platform va MLOps",
      en: "Technical stack for AI platforms and MLOps",
    },
  },
  projects: {
    eyebrow: { vi: "Du an", en: "Projects" },
    title: { vi: "He thong AI/ML tieu bieu", en: "Featured AI/ML systems" },
    openDetails: { vi: "Xem chi tiet", en: "View details" },
    roleLabel: { vi: "Vai tro", en: "Role" },
    workLabel: { vi: "Toi da lam", en: "What I did" },
    outcomeLabel: { vi: "Ket qua", en: "Outcome" },
    stackLabel: { vi: "Cong nghe", en: "Tech stack" },
    closeLabel: { vi: "Dong", en: "Close" },
  },
  experience: {
    eyebrow: { vi: "Lo trinh", en: "Timeline" },
    title: { vi: "Kinh nghiem va hoc tap", en: "Experience and education" },
  },
  contact: {
    eyebrow: { vi: "Lien he", en: "Contact" },
    title: {
      vi: "Cung bien y tuong AI thanh san pham",
      en: "Let's turn AI ideas into products",
    },
    description: {
      vi: "Neu ban dang xay dung LLM application, AI platform hoac he thong ML san xuat, hay lien he de cung trao doi.",
      en: "If you are building LLM applications, AI platforms, or production ML systems, feel free to reach out.",
    },
    nameLabel: { vi: "Ten", en: "Name" },
    namePlaceholder: { vi: "Ten cua ban", en: "Your name" },
    emailLabel: { vi: "Email", en: "Email" },
    messageLabel: { vi: "Tin nhan", en: "Message" },
    messagePlaceholder: {
      vi: "Noi dung ban muon trao doi",
      en: "What would you like to discuss?",
    },
    submit: { vi: "Gui tin nhan", en: "Send message" },
  },
};

export const focusAreas = [
  "Large Language Models",
  "Agentic AI",
  "Multi-Agent Systems",
  "MLOps",
  "AI Platforms",
  "Distributed ML Systems",
  "Applied AI",
];

export const skillGroups = [
  {
    title: { vi: "Programming", en: "Programming" },
    items: ["Python", "SQL"],
  },
  {
    title: { vi: "AI / Machine Learning", en: "AI / Machine Learning" },
    items: [
      "PyTorch",
      "TensorFlow",
      "Scikit-Learn",
      "MLflow",
      "LLM Applications",
      "Multi-Agent Systems",
      "RAG",
      "Vector Search",
    ],
  },
  {
    title: { vi: "MLOps & Infrastructure", en: "MLOps & Infrastructure" },
    items: ["Docker", "Kubernetes", "FastAPI", "Kong Gateway", "RabbitMQ", "Redis", "Celery", "Kafka"],
  },
  {
    title: { vi: "Databases & Storage", en: "Databases & Storage" },
    items: ["PostgreSQL", "MySQL", "MongoDB", "MinIO S3"],
  },
  {
    title: { vi: "Architecture", en: "Architecture" },
    items: ["Microservices", "Distributed Systems", "Model Serving", "Feature Store", "Training Pipelines"],
  },
  {
    title: { vi: "Foreign Language", en: "Foreign Language" },
    items: ["English B2"],
  },
];

export type Project = {
  title: LocalizedText;
  description: LocalizedText;
  role: LocalizedText;
  highlights: LocalizedText[];
  outcome: LocalizedText;
  tech: string[];
  metric: string;
  icon: LucideIcon;
  imageClass: string;
};

export const projects: Project[] = [
  {
    title: { vi: "Multi-Agent Text-to-SQL Platform", en: "Multi-Agent Text-to-SQL Platform" },
    description: {
      vi: "Framework Text-to-SQL huong san xuat voi cac agent cho query understanding, schema retrieval, SQL generation va validation.",
      en: "A production-oriented Text-to-SQL framework with agents for query understanding, schema retrieval, SQL generation, and validation.",
    },
    role: {
      vi: "Lead research, architecture design va development.",
      en: "Led research, architecture design, and development.",
    },
    highlights: [
      {
        vi: "Thiet ke workflow agent cho query understanding, schema retrieval, SQL generation va validation.",
        en: "Designed agent workflows for query understanding, schema retrieval, SQL generation, and validation.",
      },
      {
        vi: "Xay dung service cho LLM orchestration, vector retrieval, semantic caching va model inference.",
        en: "Built services for LLM orchestration, vector retrieval, semantic caching, and model inference.",
      },
      {
        vi: "Phat trien kien truc microservice de ho tro trien khai quy mo doanh nghiep.",
        en: "Developed microservice architecture to support enterprise-scale deployments.",
      },
    ],
    outcome: {
      vi: "Tang do tin cay cua SQL generation bang pipeline co validation va truy xuat schema theo ngu canh.",
      en: "Improved SQL generation reliability through validation and context-aware schema retrieval.",
    },
    tech: ["LLM", "Multi-Agent", "Vector Search", "FastAPI"],
    metric: "Enterprise-ready",
    icon: MessageSquareText,
    imageClass: "projectVisualSentiment",
  },
  {
    title: { vi: "Lakehouse AI Platform", en: "Lakehouse AI Platform" },
    description: {
      vi: "Dich vu quan ly model dua tren MLflow cho experiment tracking, metrics logging, model versioning, registry va serving tu dong.",
      en: "An MLflow-based model management service for experiment tracking, metrics logging, model versioning, registry, and automatic serving.",
    },
    role: {
      vi: "Lead development cho model management va serving service.",
      en: "Led development for model management and serving services.",
    },
    highlights: [
      {
        vi: "Xay dung experiment tracking, metrics logging, model versioning va centralized model registry.",
        en: "Built experiment tracking, metrics logging, model versioning, and a centralized model registry.",
      },
      {
        vi: "Trien khai automatic model loading va model serving cho deployment/inference.",
        en: "Implemented automatic model loading and serving for deployment and inference.",
      },
      {
        vi: "Dong gop vao Feature Store, training pipeline orchestration va inference service provisioning.",
        en: "Contributed to Feature Store management, training pipeline orchestration, and inference service provisioning.",
      },
    ],
    outcome: {
      vi: "Chuan hoa vong doi model tu experiment den registry va inference service trong mot nen tang AI noi bo.",
      en: "Standardized the model lifecycle from experiments to registry and inference services in an internal AI platform.",
    },
    tech: ["MLflow", "Feature Store", "Model Serving", "MLOps"],
    metric: "Model registry",
    icon: BrainCircuit,
    imageClass: "projectVisualRag",
  },
  {
    title: { vi: "NDVI Reconstruction cho Satellite Imagery", en: "NDVI Reconstruction for Satellite Imagery" },
    description: {
      vi: "Mo hinh LSTM tai tao NDVI cho giam sat tham phu lien tuc duoi anh huong may, ket hop pipeline xu ly raster quy mo lon.",
      en: "An LSTM model for NDVI reconstruction under cloud contamination, paired with large-scale raster processing pipelines.",
    },
    role: {
      vi: "Lead mot ML sub-team nghien cuu va prototype cho du lieu anh ve tinh quy mo quoc gia.",
      en: "Led a small ML sub-team researching and prototyping models on national-scale satellite imagery.",
    },
    highlights: [
      {
        vi: "Phat trien mo hinh LSTM reconstruction cho chuoi NDVI khi bi anh huong boi may.",
        en: "Developed an LSTM reconstruction model for NDVI time series affected by cloud contamination.",
      },
      {
        vi: "Xay dung pipeline xu ly anh ve tinh quy mo lon va quan ly raster terabyte-scale qua STAC API/Object Storage.",
        en: "Built large-scale satellite image pipelines and managed terabyte-scale raster datasets via STAC API and object storage.",
      },
      {
        vi: "Thiet ke ha tang ML bat dong bo/distributed voi Kubernetes, RabbitMQ, Redis, Celery va MinIO.",
        en: "Designed asynchronous and distributed ML infrastructure with Kubernetes, RabbitMQ, Redis, Celery, and MinIO.",
      },
    ],
    outcome: {
      vi: "Dat MSE = 0.015 cho bai toan reconstruction, ho tro giam sat tham phu lien tuc trong dieu kien nhieu may.",
      en: "Achieved MSE = 0.015 for reconstruction, supporting continuous vegetation monitoring under cloudy conditions.",
    },
    tech: ["LSTM", "Kubernetes", "STAC API", "MinIO"],
    metric: "MSE 0.015",
    icon: ChartSpline,
    imageClass: "projectVisualLstm",
  },
  {
    title: { vi: "Low-Code AI Platform", en: "Low-Code AI Platform" },
    description: {
      vi: "Nen tang low-code cho phep nguoi dung tao workflow AI bang cac thanh phan keo-tha truc quan.",
      en: "A low-code platform that enables users to create AI workflows through visual drag-and-drop components.",
    },
    role: {
      vi: "Tham gia thiet ke va phat trien cac component AI workflow dang module.",
      en: "Contributed to designing and developing modular AI workflow components.",
    },
    highlights: [
      {
        vi: "Xay dung cac khoi chuc nang cho data ingestion, model training, inference orchestration va monitoring.",
        en: "Built components for data ingestion, model training, inference orchestration, and monitoring.",
      },
      {
        vi: "Thiet ke cach ghep noi component de nguoi dung phi ky thuat co the tao pipeline AI truc quan.",
        en: "Designed component composition patterns so non-specialist users can create AI pipelines visually.",
      },
      {
        vi: "Dong gop vao kien truc nen tang de mo rong workflow va tai su dung cac module AI/ML.",
        en: "Contributed to platform architecture for extensible workflows and reusable AI/ML modules.",
      },
    ],
    outcome: {
      vi: "Giup rut ngan thoi gian tao workflow AI va dua cac tac vu ML pho bien vao giao dien low-code de de van hanh hon.",
      en: "Reduced the effort required to create AI workflows by moving common ML tasks into an easier low-code interface.",
    },
    tech: ["Low-Code", "AI Workflow", "Model Training", "Inference", "Monitoring"],
    metric: "Visual workflows",
    icon: Blocks,
    imageClass: "projectVisualLowCode",
  },
];

export const experiences = [
  {
    year: { vi: "03/2026 - Hien tai", en: "Mar 2026 - Present" },
    title: { vi: "Machine Learning Engineer", en: "Machine Learning Engineer" },
    company: { vi: "VNPT Information Technology Company (VNPT IT)", en: "VNPT Information Technology Company (VNPT IT)" },
    description: {
      vi: "Dan dat nghien cuu va phat trien multi-agent Text-to-SQL, Lakehouse AI Platform dua tren MLflow, model serving, semantic caching, vector retrieval va cac dich vu AI microservice.",
      en: "Led research and development for a multi-agent Text-to-SQL platform, an MLflow-based Lakehouse AI Platform, model serving, semantic caching, vector retrieval, and AI microservices.",
    },
  },
  {
    year: { vi: "05/2024 - 03/2026", en: "May 2024 - Mar 2026" },
    title: { vi: "AI/Machine Learning Engineer", en: "AI/Machine Learning Engineer" },
    company: { vi: "eK Geographical Information Technology JSC (eKGIS)", en: "eK Geographical Information Technology JSC (eKGIS)" },
    description: {
      vi: "Dan dat nhom ML nho nghien cuu mo hinh cho anh ve tinh quy mo quoc gia, xay dung LSTM NDVI reconstruction, data pipeline raster lon va ha tang bat dong bo voi Kubernetes, RabbitMQ, Redis, Celery, MinIO.",
      en: "Led a small ML team researching models for national-scale satellite imagery, built LSTM NDVI reconstruction, large raster pipelines, and asynchronous infrastructure with Kubernetes, RabbitMQ, Redis, Celery, and MinIO.",
    },
  },
  {
    year: { vi: "05/2023 - 11/2023", en: "May 2023 - Nov 2023" },
    title: { vi: "Data Scientist Intern", en: "Data Scientist Intern" },
    company: { vi: "Vietnam Internet Network Information Center (VNNIC)", en: "Vietnam Internet Network Information Center (VNNIC)" },
    description: {
      vi: "Phan tich log DNS quy mo lon de phat hien hanh vi bat thuong bang ML/DL va xay dung dashboard Grafana ho tro giam sat he thong DNS.",
      en: "Analyzed large-scale DNS traffic logs to detect abnormal behavior with ML/DL techniques and built Grafana dashboards for DNS monitoring.",
    },
  },
  {
    year: { vi: "10/2020 - 07/2024", en: "Oct 2020 - Jul 2024" },
    title: { vi: "Cu nhan Khoa hoc May tinh", en: "Bachelor of Computer Science" },
    company: { vi: "VNU - University of Engineering and Technology", en: "VNU - University of Engineering and Technology" },
    description: {
      vi: "Nen tang ve khoa hoc may tinh, machine learning, he thong phan tan va cac bai toan AI ung dung.",
      en: "Foundation in computer science, machine learning, distributed systems, and applied AI problem solving.",
    },
  },
];
