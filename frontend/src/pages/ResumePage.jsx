import React from 'react';
import 'css/pages/resume.css'

import ResumeHeader from 'components/resume/ResumeHeader'
import ResumeSectionItem from 'components/resume/ResumeSectionItem'
import ResumeSection from 'components/resume/ResumeSection'
import resumeData from 'data/resumeData';

export default function ResumePage() {
  return (
    <>
      <h1>Khai Hoan Nguyen's Resume</h1>
      <ResumeHeader person = {resumeData.person}></ResumeHeader>
      <ResumeSection title="Education" handle="education" section={resumeData.sections.education}></ResumeSection>
      <ResumeSection title="Experience" handle="experience" section={resumeData.sections.experience}></ResumeSection>
      <ResumeSection title="Leadership" handle="leadership" section={resumeData.sections.leadership}></ResumeSection>
      <ResumeSection title="Skills & Interests" handle="skills" section={resumeData.sections.skills}></ResumeSection>

    </>
    
  );
}