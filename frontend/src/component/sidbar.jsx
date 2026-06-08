import React from "react";

const SidBar = ({open , setOpen}) => {
    return (
        <aside className={` h-screen
            fixed insert-y-0  z-30
            flex flex-col
            bg-gray-900 text-white
            w-64
            transition-all duration-300 
            lg:relative lg:translate-full-0
            ${open ? 'translate-x-0' : "-translate-x-full"}
            `}>
                
            <div className="flex items-center justify-between p-4 border-b border-gray-700">
                <h1 className="text-xl font-bold">💶 Finance</h1>
                {/* Close button — only on mobile */}
                <button
                className="lg:hidden text-gray-400 hover:text-white"
                onClick={() => setOpen(false)}
                >
                    ✕ close
                </button>
            </div>

        </aside>

     
    )
}

export default SidBar;