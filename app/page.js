"use client"


import { connect, submiturl } from "@/actions/x";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Home() {

  const [url, seturl] = useState("")
  const[shorturl,setShorturl]=useState("")
  const[origurl,setorigurl]=useState("")
   const change=(e)=>{
    seturl(e.target.value);
  }
  // useEffect(() => {
  //  change();
  
  // }, [url,seturl])
  
  const formsubmithandler=async(e)=>{
    e.preventDefault()
   const res=await submiturl(url)
   setShorturl(res.Shorturl)
  }
  


  return (
    <div className="max-w-xl">
      <form onSubmit={formsubmithandler}>
        <Input type="text" onChange={change} value={url}/>
        <Button>generate</Button>
        
      </form>
      <div>
         {shorturl && (
        <div>
          <p>Your short URL:</p>
          <a href={shorturl} target="_blank" rel="noopener noreferrer">
            {shorturl}
          </a>
        </div>
      )}
      </div>

    </div>
  );
}
