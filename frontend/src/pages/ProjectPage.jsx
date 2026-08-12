import React from 'react';
import 'css/pages/projects.css';
import projectsData from 'data/projectsData.json';
import {useParams} from "react-router-dom";
import { NavLink } from 'react-router-dom';
import { MoveLeft } from 'lucide-react';


export default function ProjectPage() {
    const {handle} = useParams();
    const project = projectsData.find(p => p.handle === handle);

    return (
        <>
            <div className = 'project_finfo'>
                <div className='button_wrap'>
                    <NavLink className = 'button' to={`/projects`}>
                        <MoveLeft />
                        Back to All Projects
                    </NavLink>
                </div>
                <h1>{project.name}</h1>
                <p>{project.desc}</p>

                <div className='markdown' dangerouslySetInnerHTML={{__html: project.body_html}} />
            </div>
        </>
    )
}