interface Props{

    title:string;
}
function SkillCard({title}:Props){
    return(
         <div className="skill-card">
            <h2 className="text-2xl">
                {title}</h2>
        </div> 
    );
}
export default SkillCard;