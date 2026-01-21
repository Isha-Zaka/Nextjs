import Link from 'next/link'
import React from 'react'

const page = () => {
  return (
    <div>
      <h3> Hello this is the list of students </h3>
     <div>
      <li>
      <Link href="/about/aboutstudent/anil">Anil</Link>
      </li>
    <li>
    <Link href="/about/aboutstudent/john">John</Link>
    </li>

     </div>

    </div>
  )
}

export default page