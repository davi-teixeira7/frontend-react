import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

export default function Loja() {
  const { lojaId } = useParams<{ lojaId: string }>() 

  return (
    <main>
      <div>
        <h3> Loja do {lojaId}</h3>
      </div>
    </main>
  )
}
