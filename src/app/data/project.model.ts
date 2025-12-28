export interface Project {
    id: string;
    title: string;
    description: string;
    longDescription?: string; // Detailed description for project details page
    category: 'ai' | 'fullstack';
    status: 'Completed' | 'In Progress';
    techStack: string[];
    image?: string; // Screenshot/mockup image path
    images?: string[]; // Multiple screenshots
    githubUrl?: string; // GitHub repository
    liveUrl?: string; // Live demo (optional)
    videoUrl?: string; // Demo video (optional)
    businessImpact?: string[]; // Business value delivered
    features?: string[]; // Key features
}