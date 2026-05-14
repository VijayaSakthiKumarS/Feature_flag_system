const express=require('express');
const router=express.Router();
const db=require('../db/database');
const auth=require('../middleware/auth');

//Flag creation
router.post('/',auth,(req,res)=> {
  
    if(req.user.role!=='org_admin'){
        return res.status(403).json({message:'Access denied'});
    }
    const{flag_key}=req.body;
    if(!flag_key){
        return res.status(400).json({message:'flag_key required'});
    }
    try{
        const stmt = db.prepare('INSERT INTO feature_flags (flag_key, org_id) VALUES (?, ?)');
        stmt.run(flag_key,req.user.org_id);
        res.json({Message:'Flag created Successfully'})
        
    }catch(err){
        
        res.status(400).json({message:err.message});
    }
});

//Display flags
router.get('/',auth,(req,res)=>{
   if(req.user.role!=='org_admin'){
    return res.status(403).json({message:'Access denied'});
   }
   const flags=db.prepare('SELECT*FROM feature_flags WHERE org_id=?').all(req.user.org_id);
   res.json(flags);
});
//check flag status
router.get('/check',(req,res)=>{
   const{flag_key,org_id}=req.query;
   if(!flag_key||!org_id){
    return res.status(400).json({message:'flag_key and org_id required'});
   }

   const flag=db.prepare('SELECT*FROM feature_flags WHERE flag_key=? and org_id=?').get(flag_key,org_id);
   if(!flag){
    return res.json({enabled:false,message:'Flag not found'});
   }
   res.json({enabled:flag.enabled===1})
});

router.put('/:id',auth,(req,res)=>{
    if(req.user.role!=='org_admin'){
        return res.status(403).json({message:'Access denied'});
    }
    const{enabled}=req.body;
    db.prepare('UPDATE feature_flags SET enabled=? WHERE id=? AND org_id=?').run(enabled?1:0,req.params.id,req.user.org_id);
    res.json({message:'Flag updated'});
});
//Delete the flags
  router.delete('/:id',auth,(req,res)=>{
        if(req.user.role!=='org_admin'){
            return res.status(403).json({message:'Access denied'});
        }
        db.prepare('DELETE FROM feature_flags WHERE id=?and org_id=?').run(req.params.id,req.user.org_id);
        res.json({message:'Flag deleted'});
});


module.exports=router;