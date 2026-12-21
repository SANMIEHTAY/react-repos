import type { ClassRoom, ClassRoomDetails } from "../types/ClassRoom";
import { httpClient } from "./api";
export const classroomService = {
    getAll:async():Promise<ClassRoom[]>=>{
        const response=await httpClient.get<ClassRoom[]>("/classrooms/");
        console.log("response",response);
        console.log("response.data",response.data);
        return response.data;
    },
    getById:async(id:string):Promise<ClassRoomDetails>=>{
        const response=await httpClient.get<ClassRoomDetails>(`/classrooms/${id}`);
        return response.data;
    },
    create:async(classRoom:ClassRoom):Promise<ClassRoom>=>{
        const response=await httpClient.post<ClassRoom>("/classrooms",classRoom);
        return response.data;
    },
    update:async(id:string,classRoom:ClassRoom):Promise<ClassRoom>=>{
        const response=await httpClient.put<ClassRoom>(`/classrooms/${id}`,classRoom);
        return response.data;
    },
    delete:async(id:string):Promise<void>=>{
        await httpClient.delete(`/classrooms/${id}`);
    }

}