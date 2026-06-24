import {useState,useEffect} from 'react'
import Link from 'next/link'

export default function Menu(){
  const [menu,setMenu]=useState(null)
  useEffect(()=>{fetch('/api/menu').then(r=>r.json()).then(setMenu)},[])

  if(!menu) return <div className="p-8">Chargement...</div>

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3 header-logo"><img src="/logo.svg" className="w-12 h-12" alt="logo"/><div><h1 className="text-lg font-semibold">Le Palais des Saveurs</h1></div></div>
          <nav className="flex items-center gap-4"><Link href="/"><a className="text-sm">Accueil</a></Link><Link href="/cart"><a className="text-sm bg-red-600 text-white px-3 py-2 rounded">Panier</a></Link></nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-semibold mb-4">Menu du jour — {menu.date}</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded p-4 shadow">
            <h3 className="font-semibold">Entrée</h3>
            <p className="text-gray-600 mt-2">{menu.entree}</p>
          </div>

          <div className="bg-white rounded p-4 shadow md:col-span-1">
            <h3 className="font-semibold">Plats principaux (choisir 1)</h3>
            <div className="mt-2 space-y-3">
              {menu.plats.map((p,i)=> (
                <div key={i} className="border p-3 rounded flex items-center justify-between">
                  <div>
                    <div className="font-semibold">{p.name}</div>
                    <div className="text-sm text-gray-500">{p.desc}</div>
                  </div>
                  <div className="text-red-600 font-bold">{menu.price} MAD</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded p-4 shadow">
            <h3 className="font-semibold">Dessert</h3>
            <p className="text-gray-600 mt-2">{menu.dessert}</p>
            <div className="mt-4">
              <Link href="/checkout"><a className="block bg-green-600 text-white px-4 py-2 rounded text-center">Commander (60 MAD)</a></Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
