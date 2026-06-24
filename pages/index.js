import Link from 'next/link'

export default function Home(){
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3 header-logo">
            <img src="/logo.svg" alt="logo" className="w-16 h-16" />
            <div>
              <h1 className="text-xl font-semibold">Le Palais des Saveurs</h1>
              <p className="text-sm text-gray-500">Livraison partout à Agadir — Prix fixe 60 MAD</p>
            </div>
          </div>
          <nav className="flex items-center gap-4">
            <Link href="/menu"><a className="text-sm text-red-600">Menu du jour</a></Link>
            <Link href="/cart"><a className="bg-red-600 text-white px-4 py-2 rounded">Panier</a></Link>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-16">
        <div className="md:flex md:items-center md:justify-between">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold mb-3">Commandez le plat du jour — livraison Agadir</h2>
            <p className="text-gray-600 mb-6">Choisissez entre 2 plats principaux chaque jour, avec une entrée et un dessert. Paiement par carte ou espèces.</p>
            <Link href="/menu"><a className="inline-block bg-red-600 text-white px-5 py-3 rounded">Voir le menu du jour</a></Link>
          </div>
          <div className="md:w-1/2 mt-6 md:mt-0">
            <img src="https://images.unsplash.com/photo-1604908177522-3d78b0c8a514?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder" alt="plat" className="w-full h-56 object-cover rounded shadow" />
          </div>
        </div>
      </main>

      <footer className="bg-white mt-10">
        <div className="max-w-5xl mx-auto px-4 py-6 text-sm text-gray-600">© Le Palais des Saveurs — Livraison Agadir · Contact: 06 89 47 36 00</div>
      </footer>
    </div>
  )
}
