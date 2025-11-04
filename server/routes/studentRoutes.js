const express=require('express');
const router=express.Router();
const C=require("../controllers/studentController");

router.post("/",C.create);
router.get("/",C.getAll);
router.get("/:id",C.getOne);
router.put("/:id",C.update);
router.delete("/:id",C.delete);

module.exports=router;
