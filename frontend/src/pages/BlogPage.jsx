import React from 'react';
import placehold from 'images/placehold.jpg'
import 'css/pages/blog.css'
import blogData from 'data/blogData.json'
import linksData from 'data/linksData.json'
import PostItem from 'components/PostItem'

export default function BlogPage() {
    const sortedBlogData = [...blogData].sort((a, b) => new Date(b.date) - new Date(a.date));
    return (
        <>
            <h1>Khai Hoan Nguyen's Blog</h1>
            <div className='intro-video'>
                <img src={placehold}/>
            </div>

            <section className='links'>
                {linksData.map((link) => (
                    <a targe="_blank" href={link.url}>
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