import type { Topic } from "./Topic";

export interface ClassRoom {
    id: string;
    className: string;
    classCode: string;
    instructor: string;
    section: string;
    subject: string;
    createdAt: Date;
    updatedAt: Date;
    isRole:"teacher" | "student";
}
export interface ClassRoomDetails {
    id: string;
    className: string;
    classCode: string;
    instructor: string;
    section: string;
    subject: string;
    createdAt: Date;
    updatedAt: Date;
    isRole:"teacher" | "student";
    topics:[Topic]
}