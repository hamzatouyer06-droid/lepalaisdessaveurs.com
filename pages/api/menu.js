export default function handler(req,res){
  // Return a sample menu — in production this should query the DB
  const menu = {
    date: new Date().toLocaleDateString('fr-FR'),
    entree: 'Salade marocaine',
    plats: [
      {name: 'Poulet citron', desc: 'Accompagnement: riz'},
      {name: 'Boeuf aux légumes', desc: 'Accompagnement: pommes de terre'},
    ],
    dessert: 'Fruit',
    price: 60
  }
  res.status(200).json(menu)
}
