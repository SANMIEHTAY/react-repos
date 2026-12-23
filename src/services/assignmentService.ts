import type { AssignmentInput } from "../types/Assignment";

import { httpClient } from "./api";
export const assignmentService = {
    
    create:async(assignment:AssignmentInput):Promise<AssignmentInput>=>{
        const response=await httpClient.post<AssignmentInput>("/assignments",assignment);
        return response.data;
    },
   

}