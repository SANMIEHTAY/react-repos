// 
//</div>
import { useEffect, useState } from "react";
import { Plus,FileText } from "lucide-react"
import { ListGroup} from "react-bootstrap";
import { Link, useParams } from "react-router-dom";
import type { ClassRoomDetails } from "../types/ClassRoom";
import { classroomService } from "../services/classroomService";

function ClassRoomDetails(){
    const [showCreateMenu, setShowCreateMenu] = useState(false);
    
    //backend data
    const [classRoomDetails,setClassRoomDetails]=useState<ClassRoomDetails>();
    const [loading,setLoading]=useState<boolean>(true);
    const [error,setError]=useState<string | null>(null);
    const {id}=useParams<{id:string}>();
    const classroomId: string = id!;
    useEffect(()=>{
            classroomService.getById(classroomId)
            .then(data=>{
                setClassRoomDetails(data);
            })
            .catch(err=>{
                console.error("Error fetching classroomdetail:", err);
                setError("Failed to fetch classroomdetail.");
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
        <h2>ClassRoom Details</h2>
    
            <button
            type='button'
            onClick={() => setShowCreateMenu((prev) => !prev)}
             className="rounded-full text-sm btn btn-primary"
            >
            <Plus className="w-3 h-3" />
            Create
            </button>
            {showCreateMenu && (
                <div className="">
                    <ListGroup className="mt-2" style={{ width: '200px' }}>
                        <ListGroup.Item action as={Link} to="/assignments"> 
                            <FileText className="w-4 h-4" color='blue'/>
                            Assignment
                        </ListGroup.Item>
                        <ListGroup.Item action href="#material"> 
                            <FileText className="w-4 h-4 " color='green'/>
                            Matrerials
                        </ListGroup.Item>
                    </ListGroup>
                    
                </div>
            )}
            <hr/>
            <div>
                <h4>ClassRoom Details</h4>
                <div>Code {classRoomDetails?.classCode}</div>
                <div>Name {classRoomDetails?.className}</div>
                <div>Instructor {classRoomDetails?.instructor}</div>
                <div>
                    Topics :
                    {classRoomDetails?.topics.map((topic)=>(
                                       <div key={topic.id}>{topic.name} </div> 
                                    ))}
                </div>
            </div>
       
        
    </>)
}
export default ClassRoomDetails