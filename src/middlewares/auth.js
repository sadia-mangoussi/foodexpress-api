import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export function requireAuth(req,res,next){
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({error:'Unauthorized'});
  }
  const token = header.split(' ')[1];
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload;
    next();
  } catch(err){
    return res.status(401).json({error:'Invalid token'});
  }
}

export async function attachUser(req,res,next){
  if (!req.user?.id) return res.status(401).json({error:'Unauthorized'});
  const user = await User.findById(req.user.id);
  if (!user) return res.status(401).json({error:'Unauthorized'});
  req.currentUser = user;
  next();
}

export function requireAdmin(req,res,next){
  if (req.currentUser?.role !== 'admin') {
    return res.status(403).json({error:'Forbidden'});
  }
  next();
}

export function requireSelfOrAdmin(req,res,next){
  const isAdmin = req.currentUser?.role === 'admin';
  const isSelf = req.currentUser?._id?.toString() === req.params.id;
  if (!isAdmin && !isSelf) return res.status(403).json({error:'Forbidden'});
  next();
}
