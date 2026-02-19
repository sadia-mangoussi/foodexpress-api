import User from '../models/User.js';

export async function register(req,res){
  const user = new User(req.body);
  await user.save();
  res.status(201).json({ id: user._id, email: user.email, username: user.username, role: user.role });
}

export async function listUsers(req,res){
  const users = await User.find().select('-password').sort({ createdAt: 1 });
  res.json(users);
}

export async function getUser(req,res){
  const user = await User.findById(req.params.id).select('-password');
  if (!user) return res.status(404).json({error:'Not found'});
  res.json(user);
}

export async function updateUser(req,res){
  if (req.body.password) {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({error:'Not found'});
    Object.assign(user, req.body);
    await user.save();
    return res.json({ message:'Updated' });
  } else {
    const updated = await User.findByIdAndUpdate(req.params.id, req.body, { new:false, runValidators:true });
    if (!updated) return res.status(404).json({error:'Not found'});
    return res.json({ message:'Updated' });
  }
}

export async function deleteUser(req,res){
  const del = await User.findByIdAndDelete(req.params.id);
  if (!del) return res.status(404).json({error:'Not found'});
  res.json({ message:'Deleted' });
}
