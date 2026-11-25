import staff from "../data/user.json";
import MyMenu from "../components/menu";
import Myfooter from "../components/Myfooter";


export default function Staff(){
    let title = "ทีมงานของเรา" ;
    return (
     <div>
        <MyMenu/>
        <h1>{title}</h1>
   
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

         {
            staff.map((stfObj, ind) => (
            <div key ={ind}className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="grid grid-cols-2 ">  
                    <div>
                        <p className="mt-2 text-sm text-gray-600"><img src = {stfObj.userAvatar} className="h-35 w-35"/>
                        <h3 className="text-lg font-semibold text-gray-900">{stfObj.userFullname}</h3>
                        </p>
                    </div>
                    <div className="grid grid-cols-1">
                        <h3 className="text-lg font-semibold text-gray-900">{stfObj.userEmail}</h3>
                        <h3 className="text-lg font-semibold text-gray-900 ">Dasffawvcvds</h3>
                        <h3 className="text-lg font-semibold text-gray-900 ">Dasffawvcvds</h3>
                        <h3 className="text-lg font-semibold text-gray-900 ">Dasffawvcvds</h3>
                        <h3 className="text-lg font-semibold text-gray-900 ">Dasffawvcvds</h3>
                        <h3 className="text-lg font-semibold text-gray-900 ">Dasffawvcvds</h3>
                        <h3 className="text-lg font-semibold text-gray-900 ">Dasffawvcvds</h3>
                        <h3 className="text-lg font-semibold text-gray-900 ">Dasffawvcvds</h3>


                    </div>
                </div>
            <button className="mt-4 w-full rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                 View Proflie
            </button>
            </div>

            ))
        }

        </div>
        
        <Myfooter/>
     </div>
    );

}