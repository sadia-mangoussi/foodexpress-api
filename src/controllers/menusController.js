import Menu from '../models/Menu.js';

export async function createMenu(req,res){
  const m = new Menu(req.body);
  await m.save();
  res.status(201).json(m);
}

export async function listMenus(req,res){
  const { page=1, limit=10, sort='price', order='asc', restaurant_id } = req.query;
  const skip = (Number(page)-1) * Number(limit);
  const sortObj = { [sort]: order === 'desc' ? -1 : 1 };
  const filter = {};
  if (restaurant_id) filter.restaurant_id = restaurant_id;
  const [items, total] = await Promise.all([
    Menu.find(filter).sort(sortObj).skip(skip).limit(Number(limit)),
    Menu.countDocuments(filter)
  ]);
  res.json({ total, page:Number(page), limit:Number(limit), items });
}

export async function getMenu(req,res){
  const item = await Menu.findById(req.params.id);
  if (!item) return res.status(404).json({error:'Not found'});
  res.json(item);
}

export async function updateMenu(req,res){
  const updated = await Menu.findByIdAndUpdate(req.params.id, req.body, { new:true, runValidators:true });
  if (!updated) return res.status(404).json({error:'Not found'});
  res.json(updated);
}

export async function deleteMenu(req,res){
  const del = await Menu.findByIdAndDelete(req.params.id);
  if (!del) return res.status(404).json({error:'Not found'});
  res.json({ message:'Deleted' });
}
