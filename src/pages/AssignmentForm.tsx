import { useState, useEffect, useRef, useReducer, type ChangeEvent, type FormEvent } from 'react';
import {
  X,
  ClipboardList,
  ChevronDown,
} from 'lucide-react';
import type { AssignmentInput } from '../types/Assignment';

// Mock Data for Classes, Students, and Topics
const MOCK_CLASSES = [
  { id: 'cs101', name: 'CS 101 - Intro to Computer Science', section: 'Section A' },
  { id: 'cs202', name: 'CS 202 - Data Structures & Algorithms', section: 'Fall Term' },
  { id: 'web301', name: 'WEB 301 - Modern Frontend Architecture', section: 'Morning Lab' }
];

const MOCK_STUDENTS = [
  { id: 's1', name: 'Aung Kyaw', email: 'aung.kyaw@edu.example.com', avatar: 'AK', color: 'bg-blue-600' },
  { id: 's2', name: 'Maya Lin', email: 'maya.lin@edu.example.com', avatar: 'ML', color: 'bg-emerald-600' },
  { id: 's3', name: 'Liam Chen', email: 'liam.chen@edu.example.com', avatar: 'LC', color: 'bg-purple-600' },
  { id: 's4', name: 'Sofia Rodriguez', email: 'sofia.r@edu.example.com', avatar: 'SR', color: 'bg-amber-600' },
  { id: 's5', name: 'Noah Patel', email: 'noah.p@edu.example.com', avatar: 'NP', color: 'bg-rose-600' }
];

const INITIAL_TOPICS = [
  'Week 1: Foundations',
  'Algorithms & Complexity',
  'Hands-on Labs',
  'Capstone Projects'
];
const PERMISSION_OPTIONS = [
  { value: 'view', label: 'Students can view file' },
  { value: 'edit', label: 'Students can edit file' },
  { value: 'copy', label: 'Make a copy for each student' }
];

export interface FormState {
    values: AssignmentInput;
    errors: Record<string, string>;
    isSubmitted: boolean;
    save: AssignmentInput | null;
}
type FormAction =
    | { type: 'CHANGE_INPUT'; field: keyof AssignmentInput, payload: string |number |string[] }
    | { type: 'SET_ERRORS'; payload: Record<string, string> }
    | { type: 'SUBMIT_SUCCESS'; payload: AssignmentInput }
    | { type: 'RESET_FORM' }

const initialState: FormState = {
    values: {
        
        title: '',
        instructions: '',
        classroomId:2,
        students: []
    },
    errors: {} as Record<string, string>,
    isSubmitted: false,
    save: null
}
function formReducer(state: FormState, action: FormAction) {
    switch (action.type) {
        case 'CHANGE_INPUT':
            return {
                ...state,
                values: {
                    ...state.values,
                    [action.field]: action.payload
                },
                errors: {
                    ...state.errors,
                    [action.field]: ''
                }
            };
        case 'SET_ERRORS':
            return {
                ...state,
                errors: action.payload
            };
        case 'SUBMIT_SUCCESS':
            console.log("success")
            return {
                ...state,
                isSubmitted: true,
                errors: {},
                save: action.payload
            };
        case 'RESET_FORM': return initialState;
        default: return state;
    }
}
export default function AssignmentForm() {
  
   const [state, dispatch] = useReducer(formReducer, initialState);
    const { values, errors, isSubmitted, save } = state;
  
    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;

        const payload =value
            
        dispatch({
            type: 'CHANGE_INPUT',
            field: name as keyof AssignmentInput,
            payload,
        });
    }
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const newErrors: Record<string, string> = {};

        if (!values.title.trim()) {
            newErrors.title = 'title is required.';
        }
        
        if (!values.classroomId) {
            newErrors.classroomId = 'classroomId is > 0.';
        }

        if (Object.keys(newErrors).length > 0) {
            dispatch({ type: 'SET_ERRORS', payload: newErrors });
            return;
        }

        const newAssignment: AssignmentInput = {
            
            title: values.title,
            classroomId:2,
            instructions: values.instructions,
            students: []
        };

        dispatch({ type: 'SUBMIT_SUCCESS', payload: newAssignment });
    }
    return (
        <>
            <form onSubmit={handleSubmit}>
                <div>
                    <label >Name</label>
                    <input type="text"
                        name="name"
                        onChange={handleChange}
                        value={values.title} />
                    {errors.title && <span>{errors.title}</span>}
                </div>
                <div>
                    <label >Price</label>
                    <input type="number"
                        name="price"
                        onChange={handleChange}
                        value={values.instructions} />
                    {errors.instructions && <span>{errors.instructions}</span>}
                </div>
                <div>
                    <label >students</label>
                  
                </div>
                <div>

                </div>
            </form>
        </>)
}
