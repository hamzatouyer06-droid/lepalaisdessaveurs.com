import {useEffect, useState} from 'react'
import Link from 'next/link'

export default function Cart(){
  const [items,setItems]=useState([])
  useEffect(()=>{const s=localStorage.getItem('cart'); if(s) setItems(JSON.parse(s))},[])
  const total = items.reduce((s,i)=> s + (i.price||60)* (i.qty||1),0)
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Panier</h2>
        {items.length===0 ? <p>Panier vide. <Link href="/menu"><a className="text-red-600">Voir le menu</a></Link></p> : (
          <div>
            {items.map((it,i)=> (
              <div key={i} className="flex justify-between py-2 border-b"><div>{it.name} x{it.qty}</div><div>{it.price} MAD</div></div>
            ))}
            <div className="flex justify-between mt-4 font-bold">Total <div>{total} MAD</div></div>
            <Link href="/checkout"><a className="block mt-4 bg-red-600 text-white px-4 py-2 rounded text-center">Passer au paiement</a></Link>
          </div>
        )}
      </div>
    </div>
  )
}
