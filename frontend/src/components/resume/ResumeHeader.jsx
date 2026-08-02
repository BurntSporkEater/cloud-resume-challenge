import React from 'react';

export default function ResumeHeader(props) {
  const person = props.person;

  return (
    <section className='header'>
      <h1>{ person.name }</h1>
      <p>
        <span className='address'>{person.address}</span>
        <span className='bull'>&bull;</span>
        <span className='email'>{person.email}</span>
        <span className='bull'>&bull;</span>
        <span className='phone'>{person.phone}</span>
      </p>
    </section>
  );
}