import{Project,Service,BlogPost} from '../types';


export const projects:Project[]=[
    {
     id:1,
     title:"E-commerce Platform",
     description:"A full-stack e-commerce solution with React,Node.js and MongoDB",
     image:"/api/placeholder/600/400",
     technologies:["React","TypeScript","Node.js","MongoDB"],
     category:"web",
     githubUrl:""
    },
    {
        id:2,
        title:"ML Fraud Detection",
        description:"Machine learning model to detect fraudulent transactions with 85% accuracy",
        image:"/api/placeholder/600/400",
        technologies:["python","Tensorflow","scikit-learn","pandas","matplotlib","seaborn"],
        category:"ml",
        githubUrl:""
    },
    {
        id:3,
        title:"Open Source UI Library",
        description:" A React component library with 20+ components and full TypeScript support",
        image:"/api/placeholder/600/400",
        technologies:["React","TypeScript","Storybook","Jest"],
        category:"open-source",
        githubUrl:""
    },
    {
        id:4,
        title:"Image Classificastion API",
        description:"REST API for image classification using convolutional neural networks",
        image:"/api/placeholder/600/400",
        technologies:["Python","FastAPI","Pytorch","Docker"],
        category:"ml",
        githubUrl:""
    },
    {
        id:5,
        title:"Real-time Chat App",
        description:"WebSocket-based real-time messaging application with rooms and file sharing",
        image:"/api/placeholder/600/400",
        technologies:["React","Socket.io","Express","PostegreSQL"],
        category:"web",
        githubUrl:""
    },
    {
        id:6,
        title:"Dev Tools Extension",
        description:"Browser extensions for developers with productivity features",
       image:"/api/placeholder/600/400",
        technologies:["TypeScript","Chrome API","React","Webpack"],
        category:"open-source",
        githubUrl:""

    },
];

export const services:Service[]=[
    {
    id:1,
    title:"Front-end Development",
    description:"Building responsive,accessible, and performant web application with moderm frameworks",
    icon:"💻",
    technologies:["React","TypeScript","TaolwindCss","Next.js"],
    },
    {
        id:2,
        title:"Backend Development",
        description:"Creating robust server-side applications,APIs, and database architecture",
        icon:"⚙️",
        technologies:["Node.js","Python","PostgreSQL","MongoDB"],
    },
    {
        id:3,
        title:"Machine Learning",
        description:"Developing and deploying ML models for predictive analytics and intelligent application",
        icon:"🤖",
        technologies:["TensorFlow","PyTorch","Scikit-learn","Pandas","Matplotlib","Seaborn"],
    },
    {
        id:4,
        title:"DevOps & Deployment",
        description:"Setting up CI/CD pipelines,cloud infrastructure, and deployment strategies",
        icon:"⚙️🔄🛠️",
        technologies:["Docker","AWS","GitHub Actions","Nginx"],
    },
];

export const blogPosts:BlogPost[]=[
    {
        id:1,
        title:"Building Scalable React Application",
        excerpt:"Learn how to structure large React application for maintainability and scalability",
        image:"/api/placeholder/400/250",
        date:"October 2025",
        readTime:"3 min read",
    },
    {
        id:2,
        title:"Introduction  to Machine Learning with Python",
        excerpt:"A bigginer friendly guide to getting started with machine learning concepts",
        image:"/api/placeholder/400/250",
        date:"October 2025",
        readTime:"12 min read",
    },
    {
        id:3,
        title:"Modern CSS with Tailwind",
        excerpt:"How Tailwind CSS revolutionizes the way we write and think  about CSS in modern wev development.",
        image:"/api/placeholder/400/250",
        date:"October 2025",
        readTime:"6 min read",
    },
];