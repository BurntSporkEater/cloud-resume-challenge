import React from 'react';
import 'css/pages/projects.css'
import projectsData from 'data/projectsData.json'
import ProjectItem from 'components/ProjectItem'

export default function ProjectPage() {
    return (
        <>
            <div className='projects'>
                {projectsData.map((project) => (
                    <ProjectItem key={project.handle} project={project} />
                ))}
            </div>
        </>
    )
}