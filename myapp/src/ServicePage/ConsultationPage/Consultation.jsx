
import { IoMdChatboxes} from "react-icons/io";
import { FaPhoneAlt } from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";
import { useForm } from "react-hook-form";
import { use, useEffect, useState } from "react";
import baseApi from "../../api/baseApi";

export default function Consultation() {

  const [consultForm,setConsultForm]=useState([])
  const[services,setServices]=useState([])



  const{ register , handleSubmit , formState : {errors} } = useForm();

  const onSubmit = (data) => {
    setConsultForm(data)
    sendToServer(data)
    console.log(data);

  };



  const sendToServer=async(data)=>{
    try {
   
    const res = await baseApi.get("/consult");
    const exists = res.data.some(c => c.email === data.email);

    if (exists) {
      alert("Bu email artıq mövcuddur!");
      return; 
    }

  
    await baseApi.post("/consult", data);
    alert("Form submitted!");
  } 
  catch (err) {
    console.error(err);
  }
  }

  useEffect(()=>{
    const resultData=async()=>{
    try{
      const res=await baseApi.get("/doctorService")
      setServices(res.data)
   
       
      console.log(res.data)
    }
    catch(err){
      console.error(err)
    }
  }

  resultData()
  },[])


  let valuesOfServices=[]
    if(services.length===0) return
     valuesOfServices=Object.values(services[0])
    console.log(valuesOfServices)



  


 


  return (
    <div className="relative w-screen min-h-screen flex items-center justify-center  overflow-hidden r  pb-4">
      <img
        src="/images/consultation.jpg"
        alt="This picture is not found"
        className="object-cover w-full h-full absolute inset-0"
      />
          <div className="absolute inset-0 bg-black/75"></div>

      <div className=" flex  justify-center   absolute    w-screen h-[750px] mt-20 overflow-hidden">


        <div className=" bg-white w-[658px] h-[812px] "> 

          <div className="flex flex-col pl-10 gap-7">       
            
            <div className=" w-full  pt-10  ">
            <p className="text-black text-[25px] font-bold">Fix An Appointment</p>
          </div>

           <div className="border-1 border-[#14c9e0] bg-[#07afc5] w-12 h-[3px]"></div>

           <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col gap-6">
            
              <div className="flex gap-20">

              <div className="flex flex-col gap-2">
              <label className="font-semibold">NAME</label>
              <input {...register("name",{required:"BU NAME sahesi mutleqdir",pattern:{value: /^[A-Za-z]+$/,message:"Yalniz herf qebul olunur"} } )} className="border-b-1 border-gray-300  py-2 w-[240px]  outline-none  text-[#b4aab4]  focus:border-teal-500 focus:border-b-2 transition-all" type="text" placeholder="Your Name"></input>
              {errors.name && <p className="text-red-500 text-sm"> {errors.name.message}</p>}

              </div>

        
              <div className="flex flex-col gap-2">
              <label className="font-semibold">EMAIL ADDRESS</label>
              <input {...register("email",{required:"BU Email sahesi mutleqdir" } )}  className="border-b-1 border-gray-300  py-2 w-[240px]  outline-none  text-[#b4aab4]   focus:border-teal-500 focus:border-b-2 transition-all" type="email" placeholder="Your Email"></input>                 
                {errors.email && <p className="text-red-500 text-sm"> {errors.email.message}</p>} 
              </div>
             
            </div>

            <div className="flex gap-20">

              <div className="flex flex-col gap-1">
              <label className="font-semibold">PHONE</label>
              <input {...register("phone",{required:"BU PHONE sahesi mutleqdir",pattern:{value:/^[0-9]+$/,message:"Yalniz reqem qebul olunur"}})}  className="border-b-1 border-gray-300 text-[#b4aab4]   py-2 w-[240px]   outline-none focus:border-teal-500 focus:border-b-2 transition-all" placeholder="Your Phone"></input>
                   {errors.phone && <p className="text-red-500 text-sm"> {errors.phone.message}</p>}
              </div>
           
         
              <div className="flex flex-col gap-2">
              <label className="font-semibold">TYPE OF SERVICES</label>
                  <select {...register("service",{required:"BU SERVICE sahesi mutleqdir"})} className="border-b-1 border-gray-300  text-[#b4aab4]   py-2 w-[240px]  outline-none">
        
              <option value="">Any Service</option>

              {
               valuesOfServices.map((v, index) => (   
                <option value={v} key={index}>{v}</option>
              ))        
              } 
          
                  </select>
                {errors.service && <p className="text-red-500 text-sm"> {errors.service.message}</p>}
              </div>
           
            </div>


              <div className="flex gap-20">

              <div className="flex flex-col gap-2">
              <label className="font-semibold">STAFF</label>
            <select {...register("staff",{required:"BU STAFF sahesi mutleqdir"})} className="border-b-1 border-gray-300  py-2 w-[240px]  outline-none text-[#b4aab4]">
              <option value="">Select</option>
              <option value="null1">Null1</option>
              <option value="null2">Null2</option>
              <option value="null3">Null3</option>
              <option value="null4">Null4</option>  
                </select>
                  {errors.staff && <p className="text-red-500 text-sm"> {errors.staff.message}</p>}
              
              </div>

        
              <div className="flex flex-col gap-2">
              <label className="font-semibold">Date</label>
              <input {...register("date",{required:"BU DATE sahesi mutleqdir"})} type="date" className="border-b-1 border-gray-300  py-2 w-[240px]  outline-none focus:border-teal-500 focus:border-b-2 transition-all text-[#b4aab4]"></input>
              {errors.date && <p className="text-red-500 text-sm"> {errors.date.message}</p>}
              
                   
              </div>

              
                   
           
            </div>

                <div className="flex gap-20">

              <div className="flex flex-col  ">
              <label className="font-semibold">MESSAGE</label>
              <textarea {...register("message",{required:"Bu MESSAGE sahesi mutleqdir."})}  className="border-b-1 border-gray-300 text-[#b4aab4] h-[90px] pt-3    w-[560px]   outline-none focus:border-teal-500 focus:border-b-2 transition-all" placeholder="Your Message"></textarea>
                {errors.message && <p className="text-red-500 text-sm"> {errors.message.message}</p>}
              
              </div>



            
        


              
                   
           
                </div>


                  <div className="flex gap-20 mt-3">
                <button className="bg-cyan-400 rounded-full w-40 h-10 text-white font-bold">Submit</button>
              </div>





        </div>

           </form>


          </div> 
        
        </div>



        <div className="bg-[#424242] w-[412px] h-[812px] ">

          <div className="flex flex-col pl-10 gap-7">  



            <div className=" w-full  pt-10  ">
            <p className="text-white text-[25px] font-bold">Contact Info</p>
            </div>

            <div className="border-1 border-[#14c9e0] bg-[#07afc5] w-12 h-[3px]"></div>


          <div className=" w-full h-12  ">
            <button className=" bg-cyan-500 w-60 h-12  rounded-[10px] flex items-center justify-center gap-3 hover:bg-blue-900   transition duration-1000 ease-in-out  ">
              <p className=" text-gray-100 font-semibold ">
                Talk to a consultant
              </p>
              <IoMdChatboxes size={17} color="white" />
            </button>
          </div>

            <p className="text-[15px] font-bold text-white">Need to discuss before treatment?</p>

            <div className="flex flex-col gap-10">

              <div className="flex gap-5 ">
              <FaPhoneAlt  size={20} color="#07afc5"  />
              <div className=" border-[#14c9e0] border-l-1  w-12 h-[50px] -mt-1"></div>
              <div className="text-white font-bold">
                     <p>055-342-34-12</p>
                    <p>(012)-888-122</p>  
              </div>


              </div>

              <div className="flex gap-3   ">
                 <IoLocationOutline  size={28} color="#07afc5"    />
                  <div className=" border-[#14c9e0] border-l-1  w-12 h-[50px] -mt-1 "></div>

                   <div className="text-white font-bold ml-2">
                     <p>3524 Deerfield Drive</p>
                     <p>Valdosta GA 31601</p>  
              </div>
              </div>


            </div>

              <p className="text-white font-bold">lOREM IPUSM NESE YAZ SIPSUM</p>

          </div>
        
        
        
        
        </div>


      </div>
    </div>
  );
}

