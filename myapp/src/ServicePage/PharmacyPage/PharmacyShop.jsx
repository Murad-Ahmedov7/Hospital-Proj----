

import React, { useState } from "react";
import Card from "../../components/Card";
import * as Slider from "@radix-ui/react-slider";
import { slides2 } from "../../data/data";
export default function PharmacyShop() {
  const [value, setValue] = useState([0, 100]); // min və max dəyərlər

  const MIN_DISTANCE = 10;
  const MAX_VALUE = 100;
  const MIN_VALUE = 0;

  const handleValueChange = (newValue) => {
    let [newMin, newMax] = newValue;
    const [oldMin, oldMax] = value;


    if (newMin !== oldMin) {
      if (newMax - newMin < MIN_DISTANCE) {
        newMax = newMin + MIN_DISTANCE;
        if (newMax > MAX_VALUE) {
          newMax = MAX_VALUE;
          newMin = newMax - MIN_DISTANCE;
        }
      }
    }

  
    if (newMax !== oldMax) {
      if (newMax - newMin < MIN_DISTANCE) {
        newMin = newMax - MIN_DISTANCE;
        if (newMin < MIN_VALUE) {
          newMin = MIN_VALUE;
          newMax = newMin + MIN_DISTANCE;
      }
    }

    setValue([newMin, newMax]);
  };

  return (
    <div className="w-screen h-screen flex items-center overflow-x-hidden ">

    
      <div className="h-[70%]  w-[25%] flex flex-col  gap-10 items-end mr-5 "> 

        <div className="flex flex-col gap-7  items-center">

          <div className="flex flex-col gap-5 ">

            <p className="font-oswald font-bold text-2xl ">Categories: </p>
            {[...Array(5)].map((_, i) => (
              <div className="">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="hidden peer" />

                  <div className="w-4 h-4 rounded-full border border-gray-500 peer-checked:bg-green-600"></div>

                  <p>Baby Care & Essentials</p>
                </label>
                
              </div>
              
            ))
            }
       
          <div className="border-1  opacity-10 w-70 "></div> 

          </div>






          
        </div>

  
      <div className="flex flex-col  w-[450px] items-end gap-4 "> 
  
         
      <p className="text-2xl font-oswald  font-bold w-[76%] text-start pl-15 ">Filter by Price</p>
        <Slider.Root
          className="relative flex items-center w-[63%] h-4"
          value={value}
          onValueChange={handleValueChange}
          step={5}
          aria-label="Price range"
        >
          <Slider.Track className="bg-gray-300 relative w-full rounded-full h-1">
            <Slider.Range className="absolute bg-cyan-500 rounded-full h-full" />
          </Slider.Track>
          <Slider.Thumb className="block w-4 h-4 bg-cyan-500 rounded-full" />
          <Slider.Thumb className="block w-4 h-4 bg-cyan-500 rounded-full" />
        </Slider.Root>
        
          <div className="flex gap-2 justify-start items-center  w-[62%]">
          <p className="">Range:</p>
          <p className="text-cyan-500  text-xl font-bold">{`${value[0]}$-`}</p>
          
          <p className="text-cyan-500 text-xl font-bold">{`${value[1]}$`}</p>

          </div>



      </div>

      </div>

   

      
      <div className="w-[80%]  mt-[810px] grid grid-cols-3 grid-rows-3 gap-5 p-4">    
                {slides2.map((s) => (
          <Card s={s} />
        ))}
      </div>
    </div>
  );
}
}