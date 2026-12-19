import React from 'react'
import { FaRegCommentDots } from 'react-icons/fa'

function header() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-[#f5f5f5] font-sans text-black">
      {/* Orange Top Bar */}
      <div className="h-[8px] w-full bg-[#015AFF]"></div>

      {/* Main Header */}
      <div className="h-[74px] border-b border-[#cfcfcf] bg-[#FFFFFF] px-7 flex items-center">
        {/* Hamburger Menu */}
       

        {/* Logo */}
        <img
          src="/nokialogo.svg"
          alt="Boeing"
          className="w-[250px]"
        />
      </div>

      {/* Virtual Assistant */}
     
    </header>
  )
}

export default header