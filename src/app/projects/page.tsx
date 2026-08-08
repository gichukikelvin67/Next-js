import ProjectCard from "@/src/components/ui/ProjectCard";

function Projects(){
    return(
        <section className="p-10">
            <h1 className="text-4xl font-bold mb-8">
                My Projects
            </h1>

            <div className="grid md:grid-cols-2 gap-6">

                <ProjectCard

                title="Hospital Monitoring System"
                description="Patient managment system."
                />

                <ProjectCard
                title="RentFlow"
                description="Rental  managment platform."
                />
                <ProjectCard
                title="Portifolio Website"
                description="Built with Next.js"
                />

            </div>
        </section>
    );
}
export default Projects;