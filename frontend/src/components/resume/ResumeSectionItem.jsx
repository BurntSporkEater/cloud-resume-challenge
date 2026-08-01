import React from 'react';
import { NavLink } from 'react-router';

export default function ResumeSectionItem(props) {
  console.log(props)
  return (
    
        <div className="item-heading">
          <div className='info'>
            <h3>{props.title}</h3>
            <p>{props.subtitle}</p>
            <div className='GPA'>GPA: {props.gpa}</div>
            <div className='SAT'>SAT: {props.sat}</div>
            <div className='ACT'>ACT: {props.act}</div>
          </div>
          <div className='details'>
              <div className='location'>{props.location}</div>
              <div className='date'>{props.date}</div>
          </div>
        </div>
  );
}