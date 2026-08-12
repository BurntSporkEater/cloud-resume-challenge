import { useState, useEffect } from 'react'
import Header from 'components/Header'
import { Outlet, NavLink, useLocation } from 'react-router-dom'
import 'css/default.css'
import 'css/pygments.css'
import 'css/markdown.css';

export default function Layout() {
  const location = useLocation();
  const path = location.pathname;

  let pageName = '';
  useEffect(() => {
  if(path === '/') {
    pageName = 'blog';
  }else if(path === '/resume') {
    pageName = 'resume';
  }else if(path === '/projects') {
    pageName = 'projects';
  } else if (/^\/projects\/[^/]+$/.test(path)) {
    // Matches /projects/:handle
    pageName = "project";
  }else if (/^\/blog\/\d{2}-\d{2}-\d{4}\/[^/]+$/.test(path)) {
    // Matches /blog/YYYY-MM-DD/:handle
    pageName = "post";
  }
  

  document.body.setAttribute("location", pageName);

  return() => {
    document.body.removeAttribute("location");
  };
}, [location]);

  return (
    <>
      <Header></Header>
      <div className='content-wrap'>
        <div className='content'>
          <article>
            <Outlet></Outlet>
          </article>
        </div>
      </div>
    </>
  )
}
