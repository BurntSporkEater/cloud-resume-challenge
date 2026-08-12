import React from 'react';
import { NavLink } from 'react-router-dom';

export default function ResumeSectionItem(props) {
  const item = props.item;

  return (
    
        <div className="item-heading">
          <div className='info'>
            <h4>{item.title}</h4>
            <p>{item.subtitle}</p>
          {Array.isArray(item.desc) && item.desc.length > 0 && (
          <ul>
            {item.desc.map((text) => (
              <li key={text}>{text}</li>
              ))}
          </ul>
          )}
          </div>
          <div className='details'>
              <div className='location'>{item.location}</div>
              <div className='date'>{item.date}</div>
          </div>
     </div>
  );
}