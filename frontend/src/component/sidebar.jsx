import React from "react";
import { BsLayoutSidebarReverse, } from 'react-icons/bs';
import { MdOutlineSpaceDashboard } from "react-icons/md";
import { FaMoneyBillTransfer } from "react-icons/fa6";
import {  useNavigate} from "react-router-dom";
import './sidebar.css'


const SideBar = ({open, setOpen}) => {
    const navigate = useNavigate();

    return (
    <>
    <aside className={`flex w-52  bg-black h-screen  flex-col border-r mr-4 sidebar overflow-y-auto ${open ? 'open' : ' '}`}>
        <div className="flex flex-row justify-between">
            {open ? <h1 className="text-2xl p-4">💶 Finance</h1> : null}
            
            <button onClick={()=> setOpen(!open)}> <BsLayoutSidebarReverse className="m-4" /></button>
        </div>

        {/*button for DashBoard*/}
        <button className="flex flex-row justify-around gap-4 border mt-8 m-2 hover:bg-gray-800 rounded" onClick={() => {
            navigate('/Dashboard')
        }}>
            {open ? (
            <div className="flex items-center gap-2 p-2  rounded">
                 <MdOutlineSpaceDashboard />
                 {open && <span className="text-sm font-medium">Dashboard</span>}
            </div> ) : (
                <div className="p-1 m-2 ">
                    <MdOutlineSpaceDashboard />
                </div>
            )}            
        </button>

        {/*button for info*/}
        <button className="flex flex-row justify-around gap-4 border m-2  hover:bg-gray-800 rounded" onClick={() => {
            navigate('/info')
        }}>
            {open ? (
                <div className="flex gap-2 p-2 items-center rounded">
                    <FaMoneyBillTransfer /> <span className="text-sm font-medium"> Info</span>
                </div>
            ): (
                <div className="p-1 m-2 ">
                    <FaMoneyBillTransfer />
                </div>
            )}
            
            
        </button>
        
    </aside>
    </>
    )
}

export default SideBar;

