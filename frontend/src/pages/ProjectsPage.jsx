import React from 'react';
import 'css/pages/projects.css'
import projectsData from 'data/projectsData.json'
import ProjectItem from 'components/ProjectItem'

export default function ProjectPage() {
    return (
        <>
            <h1>Khai Hoan Nguyen's Projects</h1>
            <div className='projects'>
                {projectsData.map((project) => (
                    <ProjectItem key={project.handle} project={project} />
                ))}
            </div>
        </>
    )
}