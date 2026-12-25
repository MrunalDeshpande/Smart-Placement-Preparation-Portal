const Practice = require('../models/Practice');
exports.list = async (req, res, next) => { try { res.json(await Practice.find({ user: req.userId }).sort({ practicedAt: -1 })); } catch(e){next(e);} };
exports.create = async (req, res, next) => {
 try {
  const { title, platform, topic, difficulty, status, url, notes } = req.body;
  if (!title?.trim()) return res.status(400).json({ message: 'Problem title is required.' });
  const item = await Practice.create({ user:req.userId, title, platform, topic, difficulty, status, url, notes });
  res.status(201).json(item);
 } catch(e){next(e);}
};
exports.update = async (req,res,next) => {
 try {
  const allowed = ['title','platform','topic','difficulty','status','url','notes','practicedAt'];
  const data = Object.fromEntries(Object.entries(req.body).filter(([k]) => allowed.includes(k)));
  if (data.title !== undefined && !data.title.trim()) return res.status(400).json({message:'Title cannot be empty.'});
  const item = await Practice.findOneAndUpdate({ _id:req.params.id, user:req.userId }, data, {new:true,runValidators:true});
  if(!item) return res.status(404).json({message:'Practice record not found.'});
  res.json(item);
 } catch(e){next(e);}
};
exports.remove = async (req,res,next) => {
 try { const item = await Practice.findOneAndDelete({_id:req.params.id,user:req.userId}); if(!item) return res.status(404).json({message:'Practice record not found.'}); res.json({message:'Practice record deleted.'}); } catch(e){next(e);}
};
