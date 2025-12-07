const orders = require('../Models/orderModel')

// Place new order
exports.placeOrderController = async (req, res) => {
  const { name, contact, tableNumber, peopleCount, date, items, totalAmount, totalItems} = req.body;
  const userId=req.userId
  try {
    const order = new orders({
      userId, name, contact, tableNumber, peopleCount, date, items, totalAmount, totalItems
    });
    await order.save();
    res.status(200).json( "Order placed successfully");
  } catch (err) {
    res.status(401).json(err);
  }
};

// Admin: Get all orders
exports.getAllOrders = async (req, res) => {
  try {
    const getorders = await orders.find().sort({ createdAt: -1 });
    res.status(200).json(getorders);
  } catch (err) {
    res.status(401).json(err);
  }
};

exports.getCustomerOrders = async (req, res) => {
  try {
    const userId = req.userId;  // from JWT

    const getorderid = await orders.find({ userId });
    res.status(200).json(getorderid);

  } catch (err) {
    res.status(401).json(err);
  }
};


// exports.updateOrderStatus = async (req, res) => {
//   const { id } = req.params;        // order id
//   const { status } = req.body;      // new status

//   try {
//     const updated = await orders.findByIdAndUpdate(
//       id,
//       { status: status },           // update only status
//       { new: true }                 // return updated document
//     );

//     if (!updated) {
//       return res.status(404).json("Order not found");
//     }

//     res.status(200).json(updated);
//   } catch (err) {
//     console.log(err);
//     res.status(500).json("Server error");
//   }
// };




