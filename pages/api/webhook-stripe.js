// Placeholder for Stripe webhook - implement signature verification in production
export default function handler(req,res){
  if(req.method!=='POST') return res.status(405).end()
  // handle events
  res.status(200).json({received:true})
}
