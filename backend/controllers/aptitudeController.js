const Attempt = require('../models/Attempt');
const questions = require('../data/questions');
exports.questions = (req,res) => {
 const safe = questions.map(({answer, ...q}) => q);
 const category = req.query.category;
 res.json(category && category !== 'All' ? safe.filter(q=>q.category===category) : safe);
};
exports.submit = async(req,res,next)=>{
 try {
  const {questionId,selectedIndex}=req.body;
  const q=questions.find(x=>x.id===questionId);
  if(!q || !Number.isInteger(selectedIndex) || selectedIndex<0 || selectedIndex>=q.options.length)
   return res.status(400).json({message:'A valid question and answer are required.'});
  const correct=q.answer===selectedIndex;
  await Attempt.create({user:req.userId,questionId,category:q.category,selectedIndex,correct});
  res.json({correct,correctIndex:q.answer,explanation:q.explanation});
 }catch(e){next(e);}
};
