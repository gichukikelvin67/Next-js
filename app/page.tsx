
import Hero from "@/src/components/Hero";
import SkillCard from "@/src/components/ui/SkillCard";
import ProjectCard from "@/src/components/ui/ProjectCard";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Hero/>
      <section className="fade-in max-w-7xl mx-auto py-20 px-8">

        <h2 className="text-4xl font-bold mb-10">
          Skills
          </h2>


           <div className="grid md:grid-cols-3 gap-8">
             <SkillCard title="HTML" />
          <SkillCard title="CSS" />
          <SkillCard title="JavaScript" />
          <SkillCard title="React" />
          <SkillCard title="Next.js" />
          <SkillCard title="TypeScript" />
           </div>
      </section>

       <section className="fade-in max-w-7xl mx-auto py-20 px-8">
        <h2 className="text-4xl font-bold mb-10">
          Featured Projects
        </h2>

        <ProjectCard
        title="M-pesa App"
        description="Daraja API Integration built Next.js and Safaricom Daraja API"
        />

        <ProjectCard
        title="Weather App"
        description="React Weather Forecast"
        />
       </section>


    </div>
  );
}
