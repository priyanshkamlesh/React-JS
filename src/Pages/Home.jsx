import React, { useState, useEffect, useContext } from 'react'
import axios from 'axios'
import Navbar from '../assets/Components/Navbar'
import { NPostContext } from '../ContextApi'

const Home = () => {

    const { posts, setPosts } = useContext(NPostContext);
    async function fetchPosts() {
        try {

            const res = await axios.get("https://jsonplaceholder.typicode.com/posts?userId=1")
            setPosts(res.data);
        } catch (error) {
            alert("error")
        }
    }

    useEffect(() => {
        fetchPosts()
    }, [])

    const [id, setId] = useState("")
    const [title, setTitle] = useState("")
    const [userid, setUserid] = useState("")
    const [body, setBody] = useState("")

    // const [posts, setPosts] = useState([]) // this is will store all previous post

    async function postHandler(e) {
        e.preventDefault();
        // console.log({ id, title, userid, body });

        try {
            const res = await axios.post("https://jsonplaceholder.typicode.com/posts", {
                title: title,
                body: body,
                userId: Number(userid),
            });

            console.log(res.data);

            setPosts([...posts, res.data]);
            setId("");
            setTitle("");
            setUserid("");
            setBody("");

        } catch (error) {
            console.log(error);

        }


        //     const newpost = {
        //         id,
        //         title,
        //         userid,
        //         body
        //     }

        //     setPosts([...posts, newpost])
        //     setId("")
        //     setBody("")
        //     setUserid("")
        //     setTitle("")
    }

    return (
        <div className='p-2'>
            <Navbar />
            <div className='grid grid-cols-3 gap-2 p-2 '>
                {
                    posts.map((p, i) => {
                        return <div className='bg-blue-300/40 px-3 py-2 rounded-xl' key={i}>
                            <p className='font-bold'>
                                {p.id}
                            </p>
                            <p className='bg-blue-400/40 font-semiboldd rounded-xl px-2 my-1.5'>
                                {p.title}
                            </p>
                            <p className='bg-blue-400/40 font-semiboldd rounded-xl px-2 my-1.5'>
                                {p.body}
                            </p>
                        </div>
                    })
                }
            </div>

            <div className='flex flex-col gap-3'>
                <div className="px-10">
                    <form
                        onSubmit={postHandler}
                        className="bg-cyan-300/40 mt-7 p-2 rounded-2xl grid grid-cols-2 gap-5"
                    >
                        <div className="flex flex-col">
                            <label>Post ID:</label>
                            <input
                                type="number"
                                className="bg-blue-100/20 p-2.5 rounded-lg mt-2 border border-black"
                                value={id}
                                onChange={(e) => setId(e.target.value)}
                            />
                        </div>
                        <div className="flex flex-col">
                            <label>Post Title:</label>
                            <input
                                type="text"
                                className="bg-blue-100/20 p-2.5 rounded-lg mt-2 border border-black"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                            />
                        </div>
                        <div className="flex flex-col">
                            <label>user ID:</label>
                            <input
                                type="number"
                                className="bg-blue-100/20 p-2.5 rounded-lg mt-2 border border-black"
                                value={userid}
                                onChange={(e) => setUserid(e.target.value)}
                            />
                        </div>
                        <div className="flex flex-col">
                            <label>Post body:</label>
                            <input
                                type="text"
                                className="bg-blue-100/20 p-2.5 rounded-lg mt-2 border border-black"
                                value={body}
                                onChange={(e) => setBody(e.target.value)}
                            />
                        </div>
                        <button
                            type="submit"
                            className="bg-cyan-900 rounded-lg py-2 text-amber-100 px-4 cursor-pointer col-span-2"
                        >
                            ADD A Post
                        </button>
                    </form>
                </div>
                {/* now displaying new post */}
                {/* <div>
                            {posts.map((p, i) => {
                                return <div>
                                    <p>ID:{p.id}</p>
                                    <p>TITLE:{p.title}</p>
                                    <p>USERID:{p.userid}</p>
                                    <p>BODY:{p.body}</p>
                                </div>
                            })}
                        </div> */}
            </div>
        </div>
    )
}

export default Home