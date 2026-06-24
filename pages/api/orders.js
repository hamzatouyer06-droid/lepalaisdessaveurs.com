let orders = []

export default function handler(req,res){
  if(req.method==='GET'){
    return res.status(200).json(orders)
  }
  if(req.method==='POST'){
    const {name,phone,cart,payment} = req.body
    const id = String(Date.now())
    const order = {id,name,phone,cart,payment,status:'reçu',created_at:new Date().toISOString()}
    orders.unshift(order)
    // In production: persist to DB and trigger notifications
    return res.status(201).json({id})
  }
  res.setHeader('Allow',['GET','POST'])
  res.status(405).end('Method not allowed')
}
