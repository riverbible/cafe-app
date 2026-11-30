import React from 'react'
import { useParams } from 'react-router'

const DetailPage = () => {
  const { id } = useParams();


  return (
    <div>
      <div>
        DetailPage{id}의 페이지
      </div>
    </div>
  )
}

export default DetailPage
