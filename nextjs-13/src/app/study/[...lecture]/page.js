import React from 'react'

const page = ({params}) => {
    console.log(params.lecture)
   let pages = params.lecture;
  return (
    <div>
        study data next pages
        <h2>{pages[0]}</h2>
        <h3>{pages[1]}</h3>
        <h3>{pages[2]}</h3>
        <h3>{pages[3]}</h3>
    </div>
  )
}

export default page;