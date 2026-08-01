import React from 'react';
import { NavLink } from 'react-router';

export default function ResumeHeader(props) {
  console.log(props)
  return (
    <section className='header'>
      <h1>{ props.name }</h1>
      <p>
        <span className='address'>{props.address}</span>
        <span className='bull'>&bull;</span>
        <span className='email'>{props.email}</span>
        <span className='null'>&bull;</span>
        <span className='phone'>{props.phone}</span>
      </p>
    </section>
  );
}