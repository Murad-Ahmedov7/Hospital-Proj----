import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import baseApi from "../../api/baseApi";
import { departments } from "../../utils/department";


export default function Department() {
  

  return (
 
 <div className="relative w-screen min-h-screen ">
  <div className="absolute inset-0">
    <img
      src="/images/surgeryimg.jpg"
      alt="This picture is not found"
      className="object-cover w-full h-full"
    />
    <div className="absolute inset-0 bg-[#3AA6B9]/90"></div>
  </div>

 
  <div className="absolute top-0 bottom-130 flex items-center justify-center  w-full text-center text-white text-4xl font-bold z-10">
    Departments
  </div>

  <div className="relative z-10 flex justify-center items-center min-h-screen px-10 pt-10">
    <div className="grid grid-cols-4 grid-rows-2 gap-7 w-full ">
      {departments.map((department) => (
        <Link
          key={department.id}
          className="border rounded-2xl hover:shadow-2xl hover:bg-gray-200/20  w-full h-[212px] flex flex-col items-center justify-center gap-7 text-white"
        >
          <img
            className={`${department.width} ${department.height}`}
            src={department.img}
            alt={department.title}
          />
          <p className="font-mulish text-[25px] font-bold">
            {department.title}
          </p>
        </Link>
      ))}
    </div>
  </div>
</div> 

  );
}


