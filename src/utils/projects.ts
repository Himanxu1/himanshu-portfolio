export interface ProjectData {
  title: string;
  description: string;
  code: string;
  live: string;
  image: string;
  alt: string;
}

export const ProjectsDataAll: ProjectData[] = [
  {
    title: "ChatPDF",
    description:
      "RAG,Langchain,Nodejs,Typescript,Nextjs,shadcn,Typeorm,Mysql,Bull MQ",
    code: "https://github.com/Himanxu1/chat-with-pdf-client",
    live: "https://www.chatpdf.site/",
    image: "/chatpdf.mp4",
    alt: "ChatPDF - AI-powered PDF chat application",
  },
  {
    title: "ThumbGenius",
    description:
      "Nodejs,Typescript,Nextjs,shadcn,Typeorm,Mysql,Bull MQ,GCP cloud Storage",
    code: "https://github.com/Himanxu1/youtube-thumbnail-saas-frontend",
    live: "https://www.chatpdf.site/",
    image: "/thumbgenius.mp4",
    alt: "ThumbGenius - AI thumbnail generator",
  },
  {
    title: "Walter",
    description:
      "React.js  ,TailwindCSS, Node.js , Redux Toolkit, Framer Motion , Mongodb",
    code: "https://github.com/Himanxu1/walter-client",
    live: "https://walter-client-9moo.vercel.app/",
    image: "/walter.png",
    alt: "Walter - Modern web application",
  },
];
