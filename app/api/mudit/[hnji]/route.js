import { connectdb } from "@/lib/mongo";
import { url } from "@/schema/url";
import { NextResponse } from "next/server";

export async function GET(request,{params}){
       try {
       await connectdb();
       const {hnji}=await params;
       console.log("this is shorturl",hnji)
       const record=await url.findOne({
              shorturl:hnji
       })
       
       
       if(record){
              return NextResponse.redirect(record.originalurl)
       }
       else{a
              return NextResponse.json ({success:false,message:"Url not found"})
       }
       } catch (error) {
              console.log(error.message)
              console.error(error)
       }
   

}