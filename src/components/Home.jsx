'use client'

import React from 'react'
import { useRouter } from 'next/navigation'

export default function LandingPage() {
  const router = useRouter()

  const handleActiveClick = () => {
    // Active employees: do nothing
  }

  const handleInactiveClick = () => {
    router.push('/srp/login')
  }

  return (
    <main className="bg-white px-[22px] pt-35 pb-10 font-sans text-[#242424]">
      {/* Heading */}
      <h1 className="mx-auto mb-[24px] max-w-[544px] text-[29px] font-semibold leading-[1.2] tracking-[-0.5px]">
        How would you like to log in?
      </h1>

      {/* Login Options Card */}
      <section className="mx-auto box-border w-full max-w-[544px] rounded-[13px] border-2 border-[#d9d9d9] bg-white px-[28px] py-[20px]">
        
        {/* Active employees */}
        <div
          role="button"
          tabIndex={0}
          onClick={handleActiveClick}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') handleActiveClick()
          }}
          className="flex items-center justify-between gap-4 py-[14px]"
        >
          <div className="flex items-start gap-[20px]">
            {/* Briefcase Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mt-[3px] h-[18px] w-[18px] shrink-0 text-[#333]"
            >
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            </svg>

            <div>
              <h2 className="text-[20px] font-normal leading-[1.25] text-[#242424]">
                Active employees
              </h2>
              <p className="mt-[2px] text-[13px] leading-[1.35] text-[#4a4a4a]">
                Login with insideSRP credentials.
              </p>
            </div>
          </div>

          {/* Chevron */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-[18px] w-[18px] shrink-0 text-[#333]"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </div>

        {/* Inactive employees */}
        <div
          role="button"
          tabIndex={0}
          onClick={handleInactiveClick}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') handleInactiveClick()
          }}
          className="flex cursor-pointer items-center justify-between gap-4 pt-[14px] pb-[10px]"
        >
          <div className="flex items-start gap-[20px]">
            {/* ID Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mt-[3px] h-[18px] w-[18px] shrink-0 text-[#333]"
            >
              <rect x="3" y="3" width="18" height="18" rx="3" ry="3" />
              <circle cx="12" cy="10" r="2.5" />
              <path d="M7.5 17.5c.8-1.8 2.5-2.8 4.5-2.8s3.7 1 4.5 2.8" />
            </svg>

            <div>
              <h2 className="text-[20px] font-normal leading-[1.25] text-[#242424]">
                Inactive employees
              </h2>
              <p className="mt-[2px] max-w-[380px] text-[13px] leading-[1.4] text-[#4a4a4a]">
                Log in with your Alight Worklife user ID and password, or create them if you haven’t yet.
              </p>
            </div>
          </div>

          {/* Chevron */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-[18px] w-[18px] shrink-0 text-[#333]"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </div>

      </section>
    </main>
  )
}