import React from 'react';
import 'css/pages/projects.css';
import projectsData from 'data/projectsData';
import {useParams} from "react-router-dom";
import { NavLink } from 'react-router-dom';
import { MoveLeft } from 'lucide-react';


export default function ProjectPage() {
    const {handle} = useParams();
    const project = projectsData.find(p => p.handle === handle);

    return (
        <>
            <NavLink className = 'button l-icon' to={`/projects`}>
                <MoveLeft />
                Back to All Projects
            </NavLink>
            
            <h1>{project.name}</h1>
            <p>{project.desc}</p>
        </>
    )
}