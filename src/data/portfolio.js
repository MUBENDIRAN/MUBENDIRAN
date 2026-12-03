export const projects = [
  {
    id: 1, title: 'CloudShare',
    desc: 'Serverless file-sharing platform with secure uploads and time-limited access links. Built with AWS-managed services for zero-server operations.',
    img: '/images/cloudshare-thumbnail.png', alt: 'CloudShare',
    tags: ['AWS S3', 'Lambda', 'DynamoDB', 'Serverless'],
    github: 'https://github.com/MUBENDIRAN/CloudShare',
    demo: 'https://youtu.be/NGL95asKHoM',
  },
  {
    id: 2, title: 'Cloud Insight AI',
    desc: 'Containerized cloud monitoring service that analyzes cost & log data, generates structured reports, deployed on AWS ECS via GitHub Actions CI/CD.',
    img: '/images/ci-ai-thumbnail.png', alt: 'Cloud Insight AI',
    tags: ['Python', 'Docker', 'AWS ECS', 'CI/CD'],
    github: 'https://github.com/MUBENDIRAN/Cloud-Insight-AI',
    demo: 'https://youtu.be/7EAaSQkCl3Q',
  },
  {
    id: 3, title: "Mube's Chatbot",
    desc: 'Real-time RAG-based AI chat system with WebSocket streaming, persistent multi-chat history, and multi-document Q&A using FAISS + Groq LLM.',
    img: '/images/mube-chat-bot-logo.jpeg', alt: "Mube's Chatbot",
    tags: ['FastAPI', 'RAG', 'FAISS', 'Groq'],
    github: 'https://github.com/MUBENDIRAN/Mube-ChatBot',
    demo: 'https://youtu.be/FQVB1vDsxVg',
  },
  {
    id: 4, title: 'SitePilot',
    desc: 'MCP-powered AI agent for Telegram-based website operations. Controls deployment, file management, and site health via natural language commands.',
    img: '/images/sitepilot-workflow.png', alt: 'SitePilot',
    tags: ['Python', 'MCP', 'LLM', 'Telegram'],
    github: 'https://github.com/MUBENDIRAN/SitePilot',
    demo: 'https://youtu.be/wWsGnYfuECk',
  },
  {
    id: 5, title: 'JustPost',
    desc: 'Full-stack social media platform with FastAPI backend, JWT authentication, PostgreSQL storage, and media-based user interactions.',
    img: '/images/justpost-logo.jpeg', alt: 'JustPost',
    tags: ['FastAPI', 'PostgreSQL', 'JWT', 'Streamlit'],
    github: 'https://github.com/MUBENDIRAN/JustPost',
    demo: 'https://youtu.be/v0czx0QKHss',
  },
  {
    id: 6, title: 'ShopSense',
    desc: 'RFID navigation system for the visually impaired — enables product identification with audio feedback.',
    patent: 'Patent Application: 202441017518.',
    img: '/images/shopsense-pro.jpg', alt: 'ShopSense',
    tags: ['RFID', 'Arduino', 'Patent filed'],
    github: 'https://github.com/MUBENDIRAN/ShopSense',
    demo: 'https://youtu.be/Ou_bG1i3ybU?si=43ZudmzWYoyDtpPT',
  },
]

export const skillGroups = [
  { name: 'Languages', items: ['Python', 'Bash', 'SQL'] },
  { name: 'Backend', items: ['FastAPI', 'WebSockets'] },
  { name: 'Applied AI', items: ['LangChain', 'RAG / FAISS', 'Hugging Face'] },
  { name: 'Infrastructure', items: ['AWS', 'Docker', 'Linux', 'Git / GitHub'] },
]

export const certifications = [
  { img: '/images/aws-cloud-practitioner.png', alt: 'AWS Cloud Practitioner Essentials' },
  { img: '/images/docker-udemy.jpg',           alt: 'Docker — Udemy' },
  { img: '/images/github-actions.png',         alt: 'GitHub Actions' },
]

export const awsServices = ['S3','Lambda','DynamoDB','API Gateway','ECS','ECR','IAM','CloudFront','Comprehend']
