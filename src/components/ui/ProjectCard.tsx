import Image from "next/image";
interface Props{
    title: string;
    description: string;

}
function ProjectCard({
    title,
    description,
}: Props){
    return(
        <div className="project-card fade-in">

            <Image
            src="/images/project.jpg"
            alt={title}
            width={600}
            height={350}
            />
            <div className="p-6">

            <h2 className="text-2xl font-bold">
                {title}
            </h2>

            <p className="mt-3">
                {description}
            </p>
            </div>
        </div>
    )
}
export default ProjectCard;
