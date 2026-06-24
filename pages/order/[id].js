export default function Order({order}){
  if(!order) return <div className="p-8">Commande introuvable</div>
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-2">Commande #{order.id}</h2>
        <p className="text-gray-600">Statut: {order.status}</p>
        <div className="mt-4">
          <h3 className="font-semibold">Détails</h3>
          <pre className="mt-2 bg-gray-100 p-3 rounded">{JSON.stringify(order, null, 2)}</pre>
        </div>
      </div>
    </div>
  )
}

export async function getServerSideProps({params}){
  const res = await fetch(process.env.NEXT_PUBLIC_URL + '/api/orders?id='+params.id)
  const order = await res.json().catch(()=>null)
  return {props:{order}}
}
