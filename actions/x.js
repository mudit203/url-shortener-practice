"use server"
import { connectdb } from "@/lib/mongo"
import { url } from "@/schema/url"
import { nanoid } from "nanoid";




export const submiturl=async(Url)=>{
   try {
    await connectdb();
    const existing=await url.findOne({originalurl:Url})
    if(existing){
      return {Shorturl:`http://localhost:3000/api/mudit/${existing.shorturl}`}
    }
    const shorturl=nanoid(7);
    console.log("this is the short code",shorturl)
    await url.create({originalurl:Url,shorturl:shorturl,exists:true})
    
    return {Shorturl:`http://localhost:3000/api/mudit/${shorturl}`}
   } catch (error) {
    console.error(error)
   }
   
}