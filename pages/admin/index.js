// Minimal admin page (no auth for MVP) - lists orders
import useSWR from 'swr'

const fetcher = url => fetch(url).then(r=>r.json())

export default function Admin(){
  const {data} = useSWR('/api/orders', fetcher)
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Admin — Commandes</h2>
        {!data ? <p>Chargement...</p> : (
          <div className="space-y-3">
            {data.length===0 && <p>Aucune commande</p>}
            {data.map(o=> (
              <div key={o.id} className="border p-3 rounded">
                <div className="flex justify-between"><div>#{o.id} — {o.name}</div><div>{o.status}</div></div>
                <div className="text-sm text-gray-600">{o.phone}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
