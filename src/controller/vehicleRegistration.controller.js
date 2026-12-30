const vehicleRegistrationService = require("../service/vehicleRegistration.service");

module.exports.registerVehicleDetails = async(req,res) =>{
    try{
        const result = await vehicleRegistrationService.registerVehicle(req.body);
        return res.status(201).json({
            success: true,
            message: "Vehicle registered successfully",
            data: result
        });
    }catch(err){
        return res.status(err.statusCode || 500).json({
            success: false,
            message: err.message
        });
    }
}