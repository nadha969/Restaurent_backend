
const menu=require('../Models/menuModel')

exports.addMenuController = async (req, res) => {
    const { itemName, category, price } = req.body;

    const userId = req.userId; 
    const itemImage =  req.file.filename 

    try {
        if (!itemImage) {
            return res.status(400).json("Image is required");
        }

        const newMenu = new menu({ itemName, category, price, itemImage,userId });
          await newMenu.save();
        res.status(200).json(newMenu);
    } catch (err) {
        res.status(500).json(err);
    }
};


exports.getMenuController=async(req,res)=>{
  
   
  try{
   const listMenu=await menu.find()
   res.status(200).json(listMenu)
  }
  catch(err){
    res.status(401).json(err)
  }
}

exports.deleteMenuController=async(req,res)=>{

  const{id}=req.params
  try{
    const deletemenu=await menu.findByIdAndDelete(id)
    res.status(200).json(deletemenu)
  }
  catch(err){
    res.status(401).json(err)
  }

}

// edit menu
exports.updateMenuController=async(req,res)=>{

    const{id}=req.params
   const { itemName, category, price ,itemImage} = req.body;
    const userId = req.userId; 
     const uploadingImage=req.file?req.file.filename:itemImage 
        try{
      const updatemenu=await menu.findByIdAndUpdate({_id:id},{itemName,itemImage:uploadingImage,category,price,userId},{new:true})
      res.status(200).json(updatemenu)
    }
    catch(err){
      res.status(401).json(err)
    } 
}





