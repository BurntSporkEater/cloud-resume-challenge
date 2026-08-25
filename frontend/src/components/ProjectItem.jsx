import React from 'react';
import { NavLink } from 'react-router-dom';

export default function ProjectItem(props) {
  const project = props.project;
  
  return (
    <div className='project_item'>
        <div className='project_info'>
            <h2>{project.name}</h2>
            <p>{project.desc}</p>
            <div className='button_wrap'>
              <NavLink className='button' to={`/projects/${project.handle}`}>View Project Details</NavLink>
            </div>
        </div>
        <NavLink className='thumb' to={`/projects/${project.handle}`}>
          <img src={project.thumbnail}></img>
        </NavLink>
    </div>
  );
}