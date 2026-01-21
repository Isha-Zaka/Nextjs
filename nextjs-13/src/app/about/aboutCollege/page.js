import Link from 'next/link'
import React from 'react'

const page = () => {
  return (
    <div>
    <div>This is nested About College page</div>
    <Link href="/about"> about</Link>
    <Link href="/"> home</Link>


    <Link href={"/login-2/welcome"}>welcome Page</Link>
    </div>
  )
}

export default page;