import { createClient } from "@supabase/supabase-js"

let url = "https://piralnwecllcnlawvwae.supabase.co"
let key = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBpcmFsbndlY2xsY25sYXd2d2FlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTIzMTU5ODIsImV4cCI6MjEwNzg5MTk4Mn0.KmT3cqoQj8PZVLfabvrnhF586LT78o2Jqh6RZ0HNtg4"

const supabase = createClient(url , key);

export default function uploadMedia(file){
    
    return new Promise(
        (resolve , reject )=>{
            if(file == null){
                reject("No file Selected")
            }else{
                const timeStamp = new Date().getTime();
                // Spaces / special characters in the file name cause "Invalid key" (400) in Supabase
                const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_")
                const fileName = timeStamp + "_" + safeName

                supabase.storage.from("Images").upload(fileName , file,{
                    upsert : false,
                    cacheControl : "3600",
                }).then(
                    (res)=>{
                        if(res.error){
                            reject(res.error)
                            return
                        }
                        const publicUrl = supabase.storage.from("Images").getPublicUrl(fileName).data.publicUrl;
                        console.log(publicUrl)
                        resolve(publicUrl)
                    }
                ).catch(
                    (error)=>{
                        reject(error)
                    }
                )
            }
        }
    )

}