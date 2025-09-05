"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

export default function CustomLink({path,children}) {
    const pathName = usePathname()
    const active = pathName === path;

    
  return (
    <div>
        <Link className={active ? 'text-red-500' : ''} href={path}>{children}</Link>
    </div>
  )
}
