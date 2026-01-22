import { PlaceHolderImages } from './placeholder-images';
import { PythonIcon, ReactIcon, NodejsIcon, TailwindIcon } from '@/components/icons';
import { Database, BrainCircuit, BarChart } from 'lucide-react';

export const PROJECTS = [
  {
    id: 1,
    title: 'AI powered Sentiment Analyser',
    description: 'a web application that uses Artificial Intelligence to analyse text data. It automatically classifies feedback as positive, negative, or neutral, helping businesses make better, data-driven decisions.',
    image: PlaceHolderImages.find(img => img.id === 'project-1'),
    liveDemoUrl: 'https://sentimatic.netlify.app/',
    videoUrl: undefined,
    sourceCodeUrl: 'https://github.com/InnovHer/studio.git',
    tags: [],
  },
  {
    id: 2,
    title: 'AI learnMate',
    description: 'This AI Bot can analyze academic progress to identify knowledge gaps and suggest targeted study resources. The system can offer real-time assistance through intelligent tutoring and automated feedback. Additionally, it helps educators and institutions gain insights into student engagement and outcomes to improve learning strategies',
    image: PlaceHolderImages.find(img => img.id === 'project-2'),
    liveDemoUrl: 'https://cdn.botpress.cloud/webchat/v3.3/shareable.html?configUrl=https://files.bpcontent.cloud/2025/11/16/17/20251116171205-OIHOMNZ8.json',
    sourceCodeUrl: 'https://github.com/your-username/your-repo',
    tags: [],
  },
  {
    id: 3,
    title: 'An Accessibility app',
    description: 'Sensebridge is an all-in-one accessibility app that aids Deaf and Partially Visually impaired users. Through the use of haptic feedback and AI multi sensory feedback to increase the independence of users.',
    image: PlaceHolderImages.find(img => img.id === 'project-3'),
    liveDemoUrl: 'https://capeitinitiative.sharepoint.com/:u:/s/KZN_Service_DeskAI_Oct2025-InnovHer/IQCCSHQ8ifsIQJd5cp4v9_74ARkgtKyjYcCtJzKY8qBp04E?e=6KOZfe',
    sourceCodeUrl: 'https://github.com/andilemzolocapaciti-coder/studio.git',
    tags: [],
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
