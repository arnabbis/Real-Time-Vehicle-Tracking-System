const express = require("express");
const vehicleRegistrationRoueter = require("../src/route/vehicle.route");
const router = express.Router();


router.use("/vehicle",vehicleRegistrationRoueter);


module.exports = router;