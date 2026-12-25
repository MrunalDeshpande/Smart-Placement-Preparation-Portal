const Practice=require('../models/Practice');
const Application=require('../models/Application');
const Attempt=require('../models/Attempt');
exports.summary=async(req,res,next)=>{
 try{
  const [practice,applications,attempts]=await Promise.all([
   Practice.find({user:req.userId}),Application.find({user:req.userId}),Attempt.find({user:req.userId})
  ]);
  const solved=practice.filter(x=>x.status==='Solved').length;
  const correct=attempts.filter(x=>x.correct).length;
  res.json({
   stats:{totalPractice:practice.length,solved,aptitudeAttempts:attempts.length,aptitudeAccuracy:attempts.length?Math.round(correct/attempts.length*100):0,totalApplications:applications.length,selected:applications.filter(x=>x.status==='Selected').length},
   recentPractice:practice.slice(0,5),recentApplications:applications.slice(0,5)
  });
 }catch(e){next(e);}
};
