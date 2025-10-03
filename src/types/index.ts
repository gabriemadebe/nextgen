export interface Project{
    id:number;
    title:string;
    description:string;
    image:string;
    technologies:string[];
    category:'web'|'ml'|'open-source';
    githubUrl?:string;
    liveUrl?:string;
}

export interface Service{
    id:number;
    title:string;
    description:string;
    icon:string;
    technologies:string[];
}

export interface BlogPost{
    id:number;
    title:string;
    excerpt:string;
    image:string;
    date:string;
    readTime:string;
}