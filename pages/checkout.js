import {useState,useEffect} from 'react'
import {useRouter} from 'next/router'

export default function Checkout(){
  const [loading,setLoading]=useState(false)
  const [name,setName]=useState('')
  const [phone,setPhone]=useState('')
  const router = useRouter()

  useEffect(()=>{const s=localStorage.getItem('cart'); if(!s) router.push('/menu')},[])

  async function submit(e){
    e.preventDefault(); setLoading(true)
    const cart = JSON.parse(localStorage.getItem('cart')||'[]')
    const res = await fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,phone,cart,payment:'cash'})})
    const data = await res.json()
    setLoading(false)
    if(data?.id) router.push('/order/'+data.id)
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Checkout</h2>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm">Nom</label>
            <input required value={name} onChange={(e)=>setName(e.target.value)} className="w-full border rounded px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm">Téléphone</label>
            <input required value={phone} onChange={(e)=>setPhone(e.target.value)} className="w-full border rounded px-3 py-2" defaultValue="06 89 47 36 00"/>
          </div>
          <div>
            <label className="block text-sm">Mode de paiement</label>
            <select className="w-full border rounded px-3 py-2" defaultValue="cash">
              <option value="card">Carte (bientôt)</option>
              <option value="cash">Espèces à la livraison</option>
            </select>
          </div>
          <button className="bg-red-600 text-white px-4 py-2 rounded" disabled={loading}>{loading? 'En cours...':'Confirmer la commande'}</button>
        </form>
      </div>
    </div>
  )
}
