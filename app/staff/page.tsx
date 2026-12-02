'use client'

import staff from "../data/user.json";
import MyMenu from "../components/menu";
import Myfooter from "../components/Myfooter";
import UserRole from "../components/UserRole";
import { useState } from "react";



export default function Staff(){
    let title = "ทีมงานของเรา" ;
    const handleView = (Id: any ) => {
        alert(`คุณเลือกโปรไฟล์ ${Id}?`);
    }
    const [TmpRole, setTmpRole] = useState('');
    const [ObjStaff, setObjStaff] = useState(staff);
    const handleRole = (r) => {
     setTmpRole(r);
    }
    let filterByRole = null;
    filterByRole = ObjStaff.filter(user => 
        user.UserRole.includes(TmpRole)
    );
    const handleAddStaff = (e) => {
        e.preventDefault();
        const newStaff = {
            "userId": (filterByRole.length + 1),
            "userFullname": "Nimith Sawaengsiripol",
            "userEmail": "Nimith.sa@maill.com",
            "userAvatar": "/Imgs/4.jpg",
            "UserRole": "Customer",
            "userActive": false 
        };
        setObjStaff((prev)=>[...prev, newStaff]);
    }

    return (
     <div>
        <MyMenu/>
        <h1>{title}</h1>
        <p>
            <span className="inline-flex items-center rounded-md bg-emerald-600 px-2.5 py-0.5 text-xs font-medium text-white">
                จำนวนพนักงานของเรา {filterByRole.length} คน
            </span>
        </p>
            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full" onClick={handleAddStaff}>
                Add new Staff 
            </button>
        <div className= "flex justify-center">
           <button
                className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold py-2 px-5 rounded-full shadow-md transition duration-150"
                onClick={(e) => handleRole('')}
                >
                All
                </button>

                <button
                className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-semibold py-2 px-5 rounded-full shadow-md transition duration-150"
                onClick={(e) => handleRole('Administrator')}
                >
                Administrator
                </button>

                <button
                className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold py-2 px-5 rounded-full shadow-md transition duration-150"
                onClick={(e) => handleRole('Customer')}
                >
                Customer
                </button>

                <button
                className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-semibold py-2 px-5 rounded-full shadow-md transition duration-150"
                onClick={(e) => handleRole('staff')}
                >
                Staff
            </button>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
         {
            filterByRole.map((stfObj, ind) => (
            <div key ={ind}className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="grid grid-cols-2 ">  
                    <div>
                        <p className="mt-2 text-sm text-gray-600"><img src = {stfObj.userAvatar} className="h-35 w-35"/>
                        <h3 className="text-lg font-semibold text-gray-900">{stfObj.userFullname} <UserRole role={`${stfObj.UserRole}`}/></h3>
                        </p>
                    </div>
                    <div className="grid grid-cols-1">
                        <h3 className="text-lg font-semibold text-gray-900">{stfObj.userEmail}</h3>
                        <h3 className="text-lg font-semibold text-gray-900 ">Dasffawvcvds</h3>
                        <h3 className="text-lg font-semibold text-gray-900 ">Dasffawvcvds</h3>
                        <h3 className="text-lg font-semibold text-gray-900 ">Dasffawvcvds</h3>
                    </div>
                </div>
            <button
                 className="mt-4 w-full rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                 onClick={
                    ()=>handleView(`${stfObj.userId}`)
                    }>
                 View Proflie &rarr;
            </button>
            </div>

            ))
        }

            </div>
            
            <Myfooter/>
        </div>
        );
    }
    