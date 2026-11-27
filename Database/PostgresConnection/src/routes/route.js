const express = require("express");
const router = express.Router();

const customerController = require("../controller/customerController");

router
  .get("/", customerController.getCustomer)
  .post("/", customerController.setCustomer)
  .delete("/", customerController.deleteCustomer)


module.exports = router;