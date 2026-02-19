import Restaurant from '../models/Restaurant.js';

export async function createRestaurant(req,res){
  const r = new Restaurant(req.body);
  await r.save();
  res.status(201).json(r);
}

export async function listRestaurants(req,res){
  const { page=1, limit=10, sort='name', order='asc' } = req.query;
  const skip = (Number(page)-1) * Number(limit);
  const sortObj = { [sort]: order === 'desc' ? -1 : 1 };
  const [items, total] = await Promise.all([
    Restaurant.find().sort(sortObj).skip(skip).limit(Number(limit)),
    Restaurant.countDocuments()
  ]);
  res.json({ total, page:Number(page), limit:Number(limit), items });
}

export async function getRestaurant(req,res){
  const item = await Restaurant.findById(req.params.id);
  if (!item) return res.status(404).json({error:'Not found'});
  res.json(item);
}

export async function updateRestaurant(req,res){
  const updated = await Restaurant.findByIdAndUpdate(req.params.id, req.body, { new:true, runValidators:true });
  if (!updated) return res.status(404).json({error:'Not found'});
  res.json(updated);
}

export async function deleteRestaurant(req,res){
  const del = await Restaurant.findByIdAndDelete(req.params.id);
  if (!del) return res.status(404).json({error:'Not found'});
  res.json({ message:'Deleted' });
}
