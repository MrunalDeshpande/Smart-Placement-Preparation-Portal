const Application = require('../models/Application');
exports.list = async(req,res,next)=>{try{res.json(await Application.find({user:req.userId}).sort({appliedOn:-1}));}catch(e){next(e);}};
exports.create = async(req,res,next)=>{
 try { const {company,role,stage,status,appliedOn,notes}=req.body;
 if(!company?.trim()||!role?.trim()) return res.status(400).json({message:'Company and role are required.'});
 const item=await Application.create({user:req.userId,company,role,stage,status,appliedOn,notes}); res.status(201).json(item);
 }catch(e){next(e);}
};
exports.update = async(req,res,next)=>{
 try { const allowed=['company','role','stage','status','appliedOn','notes']; const data=Object.fromEntries(Object.entries(req.body).filter(([k])=>allowed.includes(k)));
 const item=await Application.findOneAndUpdate({_id:req.params.id,user:req.userId},data,{new:true,runValidators:true});
 if(!item)return res.status(404).json({message:'Application not found.'}); res.json(item);
 }catch(e){next(e);}
};
exports.remove=async(req,res,next)=>{try{const item=await Application.findOneAndDelete({_id:req.params.id,user:req.userId});if(!item)return res.status(404).json({message:'Application not found.'});res.json({message:'Application deleted.'});}catch(e){next(e);}};
