import React from 'react';
import 'css/pages/post.css';
import blogData from 'data/blogData.json';
import {useParams} from "react-router-dom";
import { NavLink } from 'react-router-dom';
import { MoveLeft } from 'lucide-react';


export default function PostPage() {
    const {handle} = useParams();
    const post = blogData.find(p => p.handle === handle);

    return (
        <>
                <h1>{post.name}</h1>
                <div className='date'>{post.date}</div>
                <div className='button_wrap'>
                    <NavLink className = 'button' to={`/`}>
                        <MoveLeft />
                        Back to Home
                    </NavLink>
                </div>
                <div className='markdown' dangerouslySetInnerHTML={{__html: post.body_html}} />
        </>
    )
}