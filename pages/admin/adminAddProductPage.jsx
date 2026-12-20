import { useState } from "react";
import toast from "react-hot-toast";
import uploadMedia from "../../utils/mediaUpload";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminAddProducts(){

    const [productID , setProductID] = useState("");
    const [name , setName] = useState("");
    const [altname , setAltname] = useState("")
    const [price , setPrice] = useState("")
    const [description , setDescription] = useState("") 
    const [labelledPrice , setlabelledPrice] = useState("")
    const [images , setImages] = useState([])
    const [brand , setBrand] = useState("Dell")
    const [model , setModel] = useState("")
    const [category , setCategory] = useState("laptop")
    const [isAvailable , setisAvailable] = useState(true)
    const [stock , setStock] = useState("")

    const navigate = useNavigate();

    async function handleSave(){
        try{
            const token = localStorage.getItem("token")
            if(token == null){
                toast.error("You must login first")
                window.location.href= "/login"
                return;
            }
            const mediaUploadPromises = []

            for(let i=0 ; i<images.length; i++){
                mediaUploadPromises.push(uploadMedia(images[i]));
            }

            const urls = await Promise.all(mediaUploadPromises)
            const altNamesArray = altname.split(",")

            const productData = {
                productID : productID,
                name : name,
                altNames : altNamesArray,
                price : price,
                labelledPrice : labelledPrice,
                description : description,
                images : urls,
                brand : brand,
                model : model,
                category : category,
                isAvailable : isAvailable,
                stock : stock
            }
            //upload images


            //http request
            const response = await axios.post(import.meta.env.VITE_API_URL+"/products", productData,
                {
                    headers:{
                        "Authorization" : "Bearer " + token
                    }
                }
            )

            toast.success("Product Created Sucessfully")
            navigate("/admin/products")



        }catch(error){
            console.error(error)
            // Supabase upload errors have error.message (e.g. "new row violates row-level security policy")
            toast.error(error?.response?.data?.message || error?.message || "Failed to add product. Please try again")
        }
    }


    return(
        <div className="w-full h-full flex flex-col items-center p-5 overflow-y-scroll">
           
        <div className="w-full h-[100px] bg-accent text-white rounded-lg flex justify-between items-center sticky top-0 p-5">
            <h1 className="text-2xl font-semibold ">Add New Product</h1>
            <div className="h-full flex justify-center items-center">
                <button onClick={handleSave} className=" px-4 py-2 bg-green-500 text-white rounded-lg">Save</button>
                <button className="ml-4 px-4 py-2 bg-red-500 text-white rounded-lg">Cancel</button>
            </div>
        </div>
            <div className="w-full flex flex-wrap p-5 mt-5 shadow-2xl rounded-lg">


                <div className="w-1/4 p-2 ">
                    <label className="block mb-2 font-semibold">Product ID</label>
                    <input type="text" className="border border-gray-300 w-full rounded-lg p-2"
                    value={productID}
                    onChange={
                        (e)=>{
                            setProductID(e.target.value)
                        }
                    }
                    />
                
                </div>

                <div className="w-3/4 p-2 ">
                        <label className="block mb-2 font-semibold">Name</label>
                        <input type="text" className="border border-gray-300 w-full rounded-lg p-2"
                        value={name}
                        onChange={
                            (e)=>{
                                setName(e.target.value)
                            }
                        }
                        />
                        
                </div>


                 <div className="w-full p-2 ">
                        <label className="block mb-2 font-semibold">Alt Names(comma seperated)</label>
                        <input type="text" className="border border-gray-300 w-full rounded-lg p-2"
                        value={altname}
                        onChange={
                            (e)=>{
                                setAltname(e.target.value)
                            }
                        }
                        />
                        
                </div>

                <div className="w-1/4 p-2 ">
                        <label className="block mb-2 font-semibold">Price</label>
                        <input type="text" className="border border-gray-300 w-full rounded-lg p-2"
                        value={price}
                        onChange={
                            (e)=>{
                                setPrice(e.target.value)
                            }
                        }
                        />
                        
                </div>

                  <div className="w-1/4 p-2 ">
                        <label className="block mb-2 font-semibold">Labelled Price</label>
                        <input type="text" className="border border-gray-300 w-full rounded-lg p-2"
                        value={labelledPrice}
                        onChange={
                            (e)=>{
                                setlabelledPrice(e.target.value)
                            }
                        }
                        />
                        
                </div>

                  <div className="w-1/4 p-2 ">
                    <label className="block mb-2 font-semibold">category</label>
                            <select 
                            value={category}
                            onChange={
                                (e)=>{
                                    setCategory (e.target.value)
                                }
                            } name="" id="" className="border border-gray-300 w-full rounded-lg p-2">
                                <option value="laptop">laptop</option>
                                <option value="Mobile">Mobile</option>
                                <option value="Headphone">Headphone</option>
                                <option value="Camera">Camera</option>
                                <option value="VGA">VGA</option>
                                <option value="others">Others</option>
                                
                            </select>
                            
                  </div>

                  <div className="w-1/4 p-2 ">
                        <label className="block mb-2 font-semibold">Images</label>
                        <input type="file" multiple className="border border-gray-300 w-full rounded-lg p-2"
                        onChange={
                            (e)=>{
                                setImages(e.target.files)
                            }
                        }
                        />
                        
                  </div>

                  <div className="w-full p-2 ">
                        <label className="block mb-2 font-semibold">Description</label>
                        <textarea type="file" multiple className="border border-gray-300 w-full rounded-lg p-2"
                        value={description}
                        onChange={
                            (e)=>{
                                setDescription(e.target.value)
                            }
                        }
                        />
                        
                  </div>

                  <div className="w-1/4 p-2 ">
                    <label className="block mb-2 font-semibold">Brand</label>
                            <select 
                            value={brand}
                            onChange={
                                (e)=>{
                                    setBrand (e.target.value)
                                }
                            } name="" id="" className="border border-gray-300 w-full rounded-lg p-2">
                                <option value="Dell">Dell</option>
                                <option value="Azus">Azus</option>
                                <option value="HP">Hp</option>
                                <option value="MSI">MSI</option>
                                <option value="RTX">RTX</option>
                                <option value="others">Others</option>
                                
                            </select>
                            
                  </div>

                  <div className="w-1/4 p-2 ">
                        <label className="block mb-2 font-semibold">Model</label>
                        <input type="text" className="border border-gray-300 w-full rounded-lg p-2"
                        value={model}
                        onChange={
                            (e)=>{
                                setModel(e.target.value)
                            }
                        }
                        />
                        
                    </div>

                     <div className="w-1/4 p-2 ">
                        <label className="block mb-2 font-semibold">Stock</label>
                        <input type="text" className="border border-gray-300 w-full rounded-lg p-2"
                        value={stock}
                        onChange={
                            (e)=>{
                                setStock(e.target.value)
                            }
                        }
                        />
                        
                    </div>

                    <div className="w-1/4 p-2 ">
                    <label className="block mb-2 font-semibold">isAvailable</label>
                            <select 
                            value={isAvailable}
                            onChange={
                                (e)=>{
                                    setisAvailable (e.target.value)
                                }
                            } name="" id="" className="border border-gray-300 w-full rounded-lg p-2">
                                <option value="Yes" className="bg-green-500 text-white font-semibold">yes</option>
                                <option value="No" className="bg-red-500 text-white font-semibold">No</option>
                               
                                
                            </select>
                            
                  </div>


                  

                  





                
            </div>

        </div>
    )
}