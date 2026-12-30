const express = require("express");
const vehicleRegistrationController = require("../controller/vehicleRegistration.controller");
const router = express.Router();

router.post("/register",vehicleRegistrationController.registerVehicleDetails);
router.get("/searchByVehicleNumber",vehicleRegistrationController.getVehicleByVehicleNumberDetails);
router.get("/getAllVehicles",vehicleRegistrationController.getAllVehicleDetails);

module.exports = router;