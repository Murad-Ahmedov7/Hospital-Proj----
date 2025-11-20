import React, { useEffect, useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import baseApi from "../../api/baseApi";
import { FaSearch } from "react-icons/fa";

export default function Tracking() {
  const [onClose, setOnClose] = useState(true);
  const [allConsult, setAllconsult] = useState([
    {
      id: 0,
      name: "",
      email: "",
      phone: 0,
      service: "",
      staff: "",
      date: "",
      message: "",
    },
  ]);
  
const [filterNames, setFilterNames] = useState([
  { value: "", name: "All" },              // heç bir filter
  { value: "name-asc", name: "Name (A→Z)" },
  { value: "name-desc", name: "Name (Z→A)" },
  { value: "email-asc", name: "Email (A→Z)" },
  { value: "email-desc", name: "Email (Z→A)" },
  { value: "staff-asc", name: "Staff (A→Z)" },
  { value: "staff-desc", name: "Staff (Z→A)" },
  { value: "service-asc", name: "Service (A→Z)" },
  { value: "service-desc", name: "Service (Z→A)" }
]);

const [selectedType,setSelectedType]=useState('')


const [sortedData, setSortedData] = useState([]);

const[searchOnClose,setSearchOnClose]=useState(false)

const[searchText,setSearchText]=useState('')

const handleCloseBtn = () => {
    setOnClose((prev) => !prev);
  };

const handleToggleSearch=()=>{
  setSearchOnClose(true)
}


  useEffect(() => {
    const resultdata = async () => {
      const res = await baseApi.get("/consult");
      console.log(res.data);
      setAllconsult(res.data);
    };
    resultdata();
  }, []);


  console.log(selectedType)





useEffect(()=>{




const sortData = (type, data) => {
  if (!type) return data;
  const [field, order] = type.split("-");

  return [...data].sort((a, b) => (
    order === "asc"
      ? (a[field]?.toString() || "").localeCompare(b[field]?.toString() || "")
      : (b[field]?.toString() || "").localeCompare(a[field]?.toString() || "")
  ));
};

 const sorted=sortData(selectedType,allConsult)
setSortedData(sorted);
},[selectedType,allConsult])

console.log(searchText)





const filteredData = allConsult.filter((item) => {
  const lowerSearch = searchText.toLowerCase();
  return (
    item.name.toLowerCase().includes(lowerSearch) ||
    item.email.toLowerCase().includes(lowerSearch) ||
    item.phone.toString().toLowerCase().includes(lowerSearch) ||
    item.staff.toLowerCase().includes(lowerSearch) ||
    item.message.toLowerCase().includes(lowerSearch) ||
    item.service.toLowerCase().includes(lowerSearch) 
    
  );
});

  return (
    <>
 
      <div className="w-screen h-screen   bg-zinc-800 flex flex-col justify-center items-center gap-y-2 ">
   
        
        <div
          className={` ${
            onClose
              ? "h-[7%] w-[97%] flex items-center hover:scale-102 ease-in "
              : "h-4/6 w-5/6"
          } transition-all ease-in duration-1200 bg-white rounded-xl py-4 px-7  cursor-pointer `}
        >
        
    
          <div
            onClick={() => handleCloseBtn()}
            className="flex items-center gap-2 "
          >
           
      
            <p className="  text-xl font-oswald font-bold ">Patient History</p>
            {onClose ? <FaChevronDown size={24} /> : <FaChevronUp size={24} />}
          </div>
       

          {!onClose && (
            <div className="mt-4 overflow-y-auto max-h-[85%] rounded-lg">

              <div className="w-full flex gap-7 ">   
              <div className="mb-3 flex gap-2 items-center">        
            
                <p className="text-[20px] font-bold font-oswald">Filter:</p>
                <select value={selectedType} onChange={(e)=>setSelectedType(e.target.value)} className="text-[18px] font-bold font-oswald bg-gray-200 rounded-xl h-[40px] ">
                  {
                    filterNames.map((f,index)=>(
                      <option className="text-[18px] font-bold font-oswald bg-white rounded-xl"value={f.value} key={index}>{f.name}</option>
                    ))
                  }
                </select>
            
              </div>

              <div  className="flex  gap-2 items-center mb-3 ">  {/* search div*/}
                <FaSearch onClick={()=>handleToggleSearch()}  size={25} />
                   <p className="text-[20px] font-bold font-oswald">Search</p>              
                   {
                    searchOnClose &&(
                      <>
                         <input value={searchText} onChange={(e)=>setSearchText(e.target.value)} placeholder="Search here" className="rounded-[11px] h-[40px]   border-2 "></input>
                       <button onClick={()=>{
                        setSearchOnClose(false)
                        setSearchText('')
                       }}
                       >X</button>
                      </>
                    )
                   }

               </div>
      
              </div>
              <table className="min-w-full text-center text-md text-gray-700">
                <thead className="bg-blue-50 text-[#3AA6B9] uppercase tracking-wide border-b border-gray-200">
                  <tr>
                    <th>ID</th>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Phone</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Staff</th>
                    <th className="px-4 py-3">Message</th>
                    <th className="px-4 py-3">Service</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Follow-up</th>
                    <th className="px-4 py-3">EKQ Report</th>
                    <th className="px-4 py-3">Doctor Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  
                 {
                  searchOnClose?(
                     filteredData.map((item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-blue-50 transition-all duration-200 cursor-pointer font-oswald"
                    >
                      <td className="px-4 py-3 text-gray-800">{item.id}</td>
                      <td className="px-4 py-3">{item.name}</td>
                      <td className="px-4 py-3">{item.email}</td>
                      <td className="px-4 py-3">{item.phone}</td>
                      <td className="px-4 py-3">{item.date}</td>
                      <td className="px-4 py-3">{item.staff}</td>
                      <td className="px-4 py-3">{item.message}</td>
                      <td className="px-4 py-3 text-[#3AA6B9] font-bold">
                        {item.service}
                      </td>
                     
                        <td className="px-4 py-3  font-bold bg-yellow-50  ">🟨Pending</td>
                  
                      <td>N/A</td>
                      <td>N/A</td>
                      <td>N/A</td>
                    </tr>
                  ))

                  ):
                    sortedData.map((item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-blue-50 transition-all duration-200 cursor-pointer font-oswald"
                    >
                      <td className="px-4 py-3 text-gray-800">{item.id}</td>
                      <td className="px-4 py-3">{item.name}</td>
                      <td className="px-4 py-3">{item.email}</td>
                      <td className="px-4 py-3">{item.phone}</td>
                      <td className="px-4 py-3">{item.date}</td>
                      <td className="px-4 py-3">{item.staff}</td>
                      <td className="px-4 py-3">{item.message}</td>
                      <td className="px-4 py-3 text-[#3AA6B9] font-bold">
                        {item.service}
                      </td>
                     
                        <td className="px-4 py-3  font-bold bg-yellow-50  ">🟨Pending</td>
                  
                      <td>N/A</td>
                      <td>N/A</td>
                      <td>N/A</td>
                    </tr>
                  ))
                 }
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
}


