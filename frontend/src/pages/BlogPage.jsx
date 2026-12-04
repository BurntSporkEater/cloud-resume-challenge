import React from 'react';
import intro_image from 'images/space-background.jpg'
import 'css/pages/blog.css'
import blogData from 'data/blogData.json'
import linksData from 'data/linksData.json'
import PostItem from 'components/PostItem'
import ViewCounter from 'components/ViewCounter'

export default function BlogPage() {
    const sortedBlogData = [...blogData].sort((a, b) => new Date(b.date) - new Date(a.date));
    console.log(import.meta.env.VITE_HELLO_WORLD)
    return (
        <>
            <h1>Khai Hoan Nguyen's Blog</h1>
            <ViewCounter></ViewCounter>
            <div className='intro-video'>
                <img src={intro_image}/>
            </div>

            <section className='links'>
                {linksData.map((link) => (
                    <a key={link.name} target="_blank" href={link.url}>
                        <span className="icon"> <img src={link.icon}/> </span>
                        <span className="name">{link.name}</span>
                    </a>
                ))}
            </section>


            <section className='posts'>
                <h2>Recent Posts</h2>
                {sortedBlogData.map((post) => (
                    <PostItem key={post.handle} post={post} />
                ))}
            </section>
        </>
    )
}