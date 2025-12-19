import { PlaceHolderImages } from './placeholder-images';
import { PythonIcon, ReactIcon, NodejsIcon, TailwindIcon } from '@/components/icons';
import { Database, BrainCircuit, BarChart } from 'lucide-react';

export const PROJECTS = [
  {
    id: 1,
    title: 'AI powered Sentiment Analyser',
    description: 'a web application that uses Artificial Intelligence to analyse text data. It automatically classifies feedback as positive, negative, or neutral, helping businesses make better, data-driven decisions.',
    image: PlaceHolderImages.find(img => img.id === 'project-1'),
    liveDemoUrl: '#',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Example video URL
    sourceCodeUrl: 'https://github.com/InnovHer/studio.git',
    tags: [],
  },
  {
    id: 2,
    title: 'E-commerce Recommendation Engine',
    description: 'Developed a personalized recommendation system for an e-commerce platform, increasing user engagement and sales by 15%.',
    image: PlaceHolderImages.find(img => img.id === 'project-2'),
    liveDemoUrl: '#',
    sourceCodeUrl: 'https://github.com/your-username/your-repo',
    tags: ['Python', 'Flask', 'React', 'Firebase'],
  },
  {
    id: 3,
    title: 'Interactive Project Dashboard',
    description: 'A responsive dashboard for project management, featuring real-time updates, task tracking, and collaborative tools.',
    image: PlaceHolderImages.find(img => img.id === 'project-3'),
    liveDemoUrl: '#',
    sourceCodeUrl: 'https://github.com/your-username/your-repo',
    tags: ['Next.js', 'Tailwind CSS', 'Supabase', 'Data Visualization'],
  },
];

export const SKILLS = [
    {
        name: "React / Next.js",
        level: 90,
        icon: ReactIcon,
    },
    {
        name: "Node.js / Express",
        level: 85,
        icon: NodejsIcon,
    },
    {
        name: "Python (ML/AI)",
        level: 80,
        icon: PythonIcon,
    },
    {
        name: "Databases (SQL/NoSQL)",
        level: 75,
        icon: Database,
    },
    {
        name: "Tailwind CSS",
        level: 95,
        icon: TailwindIcon,
    },
    {
        name: "Machine Learning Concepts",
        level: 70,
        icon: BrainCircuit,
    },
    {
        name: "Data Visualization",
        level: 80,
        icon: BarChart,
    }
];
