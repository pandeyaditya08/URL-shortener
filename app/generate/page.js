"use client"

import React from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { useState } from 'react';

const Generate = () => {

  // const [link, setlink] = useState("")
  // const [linktext, setlinktext] = useState("")
  const [links, setlinks] = useState([{link:"", linktext: ""}])
  const [handle, sethandle] = useState("")
  const [pic, setpic] = useState("")

  const handlechange = (index, link, linktext) => {
    setlinks((initiallinks)=> {
      return initiallinks.map((item, i)=>{
        if(i === index){
          return {link, linktext }
        }
        else{
          return item
        }
      })
    })
  }

    const addlink = () => {
      setlinks(links.concat([{link: "", linktext: ""}]))
    }


  const submitlink = async () => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      "links": links,
       "pic": pic,
      "handle": handle
    });

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow"
    };

    const r = await fetch("http://localhost:3000/api/add", requestOptions)
    const result = await r.json()
    toast(result.message)
    // setlink("")
    // setlinktext("")

    setlinks([])
    setpic("")
    sethandle("")

  }


  return (
    <div className='grid grid-cols-2 bg-fuchsia-300 h-screen'>
      <div className='flex flex-col justify-center mx-auto gap-4'>

        <ToastContainer />

        <div className='text-2xl font-bold'>
          Create your Bittree
        </div>
        <div className='flex flex-col gap-2'>
          <p className='text-xl'>Step 1: Claim your Handle</p>
          <input value={handle || ""} onChange={(e) => sethandle(e.target.value)} className='bg-white rounded-2xl p-2 ml-8' type="text" placeholder='Choose a handle' />
        </div>
        <div className='flex flex-col gap-2'>
          <p className='text-xl'>Step 2: Add Links</p>
          {links && links.map((item, index)=>{
            return <div key={index} className='flex gap-2'>
            <input value={item.link || ""} onChange={e => {handlechange(index, e.target.value, item.linktext)}} className='bg-white rounded-2xl p-2 ml-8' type="text" placeholder='enter link text' />
            <input value={item.linktext || ""} onChange={e => {handlechange(index,  item.link, e.target.value)}} className='bg-white rounded-2xl p-2' type="text" placeholder='Enter link' />
           
          </div>
          })}
           <button className='bg-gray-900 text-white font-bold rounded-full p-2 mx-auto' onClick={()=>addlink()}>+Add Link</button>
        </div>
        <div className='flex flex-col gap-2'>
          <p className='text-xl'>Step 3: Add picture and Finalise</p>
          <div className='flex gap-2'>
            <input value={pic || ""} onChange={(e) => setpic(e.target.value)} className='bg-white rounded-2xl p-2 ml-8' type="text" placeholder='Enter link to your picture' />
            <button disabled={pic == "" || handle == "" || links[0].linktext == ""} onClick={()=>{submitlink()}} className='disabled:bg-gray-200 p-2 bg-gray-900 text-white font-bold rounded-full p-2'>Create your Bitlink</button>
          </div>
        </div>


      </div>
    </div>
  )
}

export default Generate
