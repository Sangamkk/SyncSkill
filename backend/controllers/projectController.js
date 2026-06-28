const Project =
require("../models/Project");

const createProject =
async(req,res)=>{

 try{

  const project =
  await Project.create(
   req.body
  );

  res.status(201).json(
   project
  );

 }catch(error){

  res.status(500).json({
   message:error.message
  });

 }

};

const getProjects =
async(req,res)=>{

 try{

  const projects =
  await Project.find({
   userId:req.params.userId
  });

  res.json(projects);

 }catch(error){

  res.status(500).json({
   message:error.message
  });

 }

};

const deleteProject =
async(req,res)=>{

 try{

  await Project.findByIdAndDelete(
   req.params.id
  );

  res.json({
   message:"Project Deleted"
  });

 }catch(error){

  res.status(500).json({
   message:error.message
  });

 }

};

module.exports={
 createProject,
 getProjects,
 deleteProject
};