const express=require('express')
const router=express.Router()
const userController=require('../Controller/userController')
const multerMiddlewear=require('../Middleware/multermiddleware')
const menuController=require('../Controller/menuController')
const jwtmiddleware=require('../Middleware/jwtmiddleware')
const orderController=require('../Controller/orderController')
const jwtMiddleware = require('../Middleware/jwtmiddleware')
// register
router.post('/register',userController.registerController)

// login
router.post('/login',userController.loginController)

// addmenu
router.post('/add-menu',jwtmiddleware,multerMiddlewear.single('itemImage'),menuController.addMenuController)

// display menu
router.get('/list-menu',menuController.getMenuController)


// edit menu
router.put('/update-menu/:id',jwtmiddleware,multerMiddlewear.single('itemImage'),menuController.updateMenuController)

// delete menu
router.delete('/delete-menu/:id',jwtmiddleware,menuController.deleteMenuController)

// place order
router.post('/place-order',jwtmiddleware,orderController.placeOrderController)

// admin-get orders
router.get('/admin-orders',orderController.getAllOrders);

// customer show their orders
router.get('/customer-orders',jwtMiddleware, orderController.getCustomerOrders)

// search
// router.get('/search-menu',menuController.searchMenu)

// update status
// router.put('/update-order-status/:id', jwtmiddleware,orderController.updateOrderStatus);



module.exports=router;