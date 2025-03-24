import Link from 'next/link'
import React from 'react'

const page = () => {
  return (
    <div>
    <div>This is nested About College page</div>
    <Link href="/about"> about</Link>
    <Link href="/"> home</Link>
    </div>
  )
}

export default page