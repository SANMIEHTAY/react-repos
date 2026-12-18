import { useState,useEffect } from "react";
import { ClassRoomCard } from "../components/courses/ClassRoomCard";
import type { ClassRoom } from "../types/ClassRoom";
import { classroomService } from "../services/classroomService";

//sync data
// const classRooms:ClassRoom[]=[
//     {id:'101',className:"OJT",classCode:"OJT101",instructor:"DMZ",section:"A",subject:"Computer Science",createdAt:new Date(),updatedAt:new Date(),isRole:"teacher"},
//     {id:'102',className:"JWD",classCode:"JWD102",instructor:"DTDM",section:"B",subject:"Web Development",createdAt:new Date(),updatedAt:new Date(),isRole:"student"},
//     {id:'103',className:"PFC",classCode:"PFC103",instructor:"DSMH",section:"C",subject:"Project Management",createdAt:new Date(),updatedAt:new Date(),isRole:"student"},
//     {id:'104',className:"DBMS",classCode:"DBMS104",instructor:"DMM",section:"D",subject:"Database Management",createdAt:new Date(),updatedAt:new Date(),isRole:"teacher"},
//     {id:'105',className:"AI",classCode:"AI105",instructor:"DMM",section:"E",subject:"Artificial Intelligence",createdAt:new Date(),updatedAt:new Date(),isRole:"student"},

// ];
export function ClassRoomPage(){
    const [classRooms,setClassRooms]=useState<ClassRoom[]>([]);
    const [loading,setLoading]=useState<boolean>(true);
    const [error,setError]=useState<string | null>(null);

    useEffect(()=>{
        classroomService.getAll()
        .then(data=>{
            setClassRooms(data);
        })
        .catch(err=>{
            console.error("Error fetching classrooms:", err);
            setError("Failed to fetch classrooms.");
        })
        .finally(()=>{
            setLoading(false);
        })
    },[])
    if(loading){
        return <div>Loading...</div>
    }
    if(error){
        return <div>{error}</div>
    }
    return (<>
        <div>
            
            <div className="row g-4">
                {classRooms.map((course)=>(
                   <ClassRoomCard key={course.id} classRoom={course}  bannerColor={course.isRole === "teacher" ? "banner-blue" : "banner-green"}/>
                ))}
            </div>
        </div>
    </>)
}