const express=require('express');
const router=express.Router();
const db=require('../db/database');
const auth=require('../middleware/auth');

//super admin login and creating organizations
router.post('/',auth,(req,res)=>{
    if(req.user.role!=='super_admin'){
        return res.status(403).json({message:'Access denied'});
    }
    const {name}=req.body;
    if(!name){
        return res.status(400).json({message:'valid credentials needed'});
    }
    try{
      const stmt=db.prepare('INSERT INTO organizations(name)VALUES(?)');
      stmt.run(name);
      res.json({message:'Organization created successfully'});
    }catch(err){
        res.status(400).json({message:'Organization already exists'});
    }
});
//Display Organizations
router.get('/',auth,(req,res)=>{
    if(req.user.role!=='super_admin'){
        return res.status(403).json({message:'Access denied'});
    }
    const orgs=db.prepare('SELECT * FROM organizations ').all();
    res.json(orgs);
});
module.exports=router;