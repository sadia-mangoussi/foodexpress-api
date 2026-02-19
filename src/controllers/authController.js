import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export async function login(req,res){
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({error:'Invalid credentials'});
  const ok = await user.comparePassword(password);
  if (!ok) return res.status(401).json({error:'Invalid credentials'});
  const token = jwt.sign({ id:user._id, role:user.role }, process.env.JWT_SECRET, { expiresIn: '2h' });
  res.json({ token });
}
