import React from 'react';
import 'css/pages/resume.css'

export default function ResumePage() {
  return (
    <>
      <section className='header'>
      <h1>Khai Hoan Nguyen</h1>
      <p>
        Home or Campus Street Address 
        &bull; 
        City, State Zip 
        &bull; 
        youremail@college.harvard.edu 
        &bull; 
        +1-234-567-8901
      </p>
    </section>
    <section className="education">
      <h2>Education</h2>
      <div className='item'>
        <div className="item-heading">
          <div className='info'>
            <h3>South County High School</h3>
            <div className='GPA'>GPA: 4.24</div>
            <div className='SAT'>SAT: 1500</div>
            <div className='ACT'>ACT: 32</div>
          </div>
          <div className='details'>
              <div className='location'>Lorton, VA</div>
              <div className='date'>2028</div>
          </div>
        </div>
      </div>
    </section>
    <section className="experience">
      <h2>Experience</h2>
      <div className='item'>
        <div className="item-heading">
          <div className='info'>
            <h3>South County VEX Robotics</h3>
            <p>Builder</p>
          </div>
          <div className='details'>
            <div className='location'>City, State (or remote)</div>
            <div className='date'>Month Year &ndash; Month Year</div>
          </div>
        </div>
        <div className="'desc">
          <ul>
            <li> 60+ hours planning, building, and testing a robot for the VEX Robotics competition</li>
            <li> Attended regional VEX Robotics competition and performed maintenance on the robot</li>
            <li> Led a team of 5 students in designing and building a robot for the VEX Robotics competition</li>
          </ul>
        </div>
      </div>
    </section>
    <section className="leadership">
      <h2>Leadership</h2>
      <div className='item'>
        <div className="item-heading">
          <div className='info'>
            <h3>Organization</h3>
            <p>Builder</p>
          </div>
          <div className='details'>
            <div className='location'>City, State (or remote)</div>
            <div className='date'>Month Year &ndash; Month Year</div>
          </div>
        </div>
        <div className="'desc">
          <ul>
            <li>Responsibility or achievement 1</li>
            <li>Responsibility or achievement 2</li>
            <li>Responsibility or achievement 3</li>
          </ul>
        </div>
      </div>
    </section>
    <section className="skills">
      <h2>Skills & Interests</h2>
      <div className='item'>
        <div className="item-heading">
          <div className='info'>
            <h3>Programming Languages</h3>
            <p>I'm a beginner in Python and Java.</p>
          </div>
          <div className='details'>
            <div className='location'>Lorton, VA</div>
            <div className='date'>2026</div>
          </div>
        </div>
        <div className="item-heading">
          <div className='info'>
            <h3>AWS Certified Cloud Practitioner</h3>
            <p>I passed the AWS Certified Cloud Practitioner exam.</p>
          </div>
          <div className='details'>
            <div className='location'>WoodBridge, VA</div>
            <div className='date'>Valid Till: 2026-2029</div>
          </div>
        </div>
      </div>
    </section>
    </>
    
  );
}