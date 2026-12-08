import React from 'react'
import { useParams } from 'react-router-dom'

export default function Posts({nu, na}) {
   const {shahena} = useParams()
  return (
    <div>
        <h1>This is the posts page - {shahena} / age {nu} name {na}</h1>
    </div>
  )
}
