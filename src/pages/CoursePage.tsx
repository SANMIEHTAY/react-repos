import { CourseCard } from "../components/courses/CourseCard";

const mod_courses=[
    {id:'101',title:"OJT",instructor:"DMZ"},
    {id:'102',title:"JWD",instructor:"DTDM"},
    {id:'103',title:"PFC",instructor:"DSMH"}
];
export function CoursePage(){
    return (<>
        <div>
            <h1>Our Courses</h1>
            <div>
                {mod_courses.map((course)=>(
                    <CourseCard key={course.id}
                    id={course.id} title={course.title} instrauctor={course.instructor}/>
                ))}
            </div>
        </div>
    </>)
}