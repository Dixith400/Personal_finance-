import { useEffect, useState } from 'react'
import './App.css'
import Dashboard from './component/Dashboard'
import { FaBeer } from 'react-icons/fa';
import SidBar from './component/sidbar';
import SideBar from './component/sidebar';
import { Routes, Route } from 'react-router-dom';
import Info from './component/Info';
import { getTransactions } from './utils/storage';

function App() {

  const [open, setOpen] = useState(false);
  const [transaction, setTransaction] = useState(() => getTransactions());

  return (
    
    <>
    <div className='flex bg-black  h-screen overflow-hidden'>
      
        <SideBar open={open} setOpen={setOpen} />
      

      <main className='flex-1 overflow-y-auto'>
        <Routes>
          <Route path='/Dashboard' element={<Dashboard transaction={transaction} setTransaction={setTransaction}/>} />
          <Route path='/info' element={<Info transaction={transaction}/>} />
        </Routes>

      </main>
    
    </div>
    </>
  );
}

export default App;

// { <div className="flex h-screen">


//         {/* open on mobile when sides is open */}
//         {open && (
//           <div 
//           className='fixed insert-0 bg-purple-900 lg:hidden z-20 w-20'
//           onClick={() => setOpen(false)}
//         />)}

//         {/*side bar component*/}
//         <SideBar open={open} setOpen = {setOpen} />

//       {/*step 3 main content }
      
//         {/* page content */}
//       <main className="flex-1 overflow-y-auto p-4 lg:p-8">

//         <button
//         className='lg:hidden mb:6 p-2 rounded-md bg-gray-900 text-white'
//         onClick={() => setOpen(true)}
//         >☰

//         </button>
//         <h1 className="text-2xl font-bold">Dashboard</h1>

//       </main>
       
//     </div>
  
// }
