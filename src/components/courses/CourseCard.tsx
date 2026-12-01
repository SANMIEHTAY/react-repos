import { Link } from "react-router-dom";

interface CourseCardProps{
    id:string;
    title:string;
    instrauctor:string
}
export function CourseCard({id,title,instrauctor}:CourseCardProps){
    return (<>
        <Link to={`/courses/${id}`}>
            <h2>{title}</h2>
            <p>{instrauctor}</p>
        </Link>
    </>)
}