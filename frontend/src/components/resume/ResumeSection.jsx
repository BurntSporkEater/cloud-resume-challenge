import React from 'react';
import { NavLink } from 'react-router-dom';
import ResumeSectionItem from 'components/resume/ResumeSectionItem'

export default function ResumeSection(props) {
  const section = props.section;
  const title = props.title;
  const handle = props.handle;
  
  return (
    <section className={handle}>
      <h3>{props.title}</h3>
      <div className='items'>
        {section.map((item) => (
          <ResumeSectionItem key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}