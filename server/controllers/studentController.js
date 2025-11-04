const Student=require("../models/Student");

exports.create=async(req,res)=>{
  try{res.json(await Student.create(req.body))}
  catch(e){res.status(400).json({error:e.message})}
}
exports.getAll=async(req,res)=>{res.json(await Student.find())}
exports.getOne=async(req,res)=>{
  const s=await Student.findById(req.params.id);
  if(!s)return res.status(404).json({error:"not found"});
  res.json(s);
}
exports.update=async(req,res)=>{
  const u=await Student.findByIdAndUpdate(req.params.id,req.body,{new:true});
  res.json(u);
}
exports.delete=async(req,res)=>{
  await Student.findByIdAndDelete(req.params.id);
  res.json({success:true});
}
