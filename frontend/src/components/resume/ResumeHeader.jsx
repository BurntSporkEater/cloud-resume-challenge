import { Heading2 } from 'lucide-react';
import React from 'react';

export default function ResumeHeader(props) {
  const person = props.person;

  return (
    <section className='header'>
      <h2>{ person.name }</h2>
      <p>
        <span className='address'>{person.address}</span>
        <span className='bull'>&bull;</span>
        <span className='email'><a href={`mailto:${person.email}`}>{person.email}</a></span>
        <span className='bull'>&bull;</span>
        <span className='phone'>{person.phone}</span>
      </p>
    </section>
  );
}