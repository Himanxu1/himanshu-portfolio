import Blogs from "@/components/Blogs";
import Connect from "@/components/Connect";
import Experience from "@/components/Experience";
import Introduction from "@/components/Introduction";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Introduction />
      <Experience />
      <Skills />
      <Projects />
      <Blogs />
      <Connect />
    </main>
  );
}
