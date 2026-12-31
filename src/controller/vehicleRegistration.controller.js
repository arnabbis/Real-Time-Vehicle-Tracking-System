const vehicleRegistrationService = require("../service/vehicleRegistration.service");

module.exports.registerVehicleDetails = async (req, res) => {
  try {
    const result = await vehicleRegistrationService.registerVehicle(req.body);
    return res.status(201).json({
      success: true,
      message: "Vehicle registered successfully",
      data: result,
    });
  } catch (err) {
    return res.status(err.statusCode || 500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports.getVehicleByVehicleNumberDetails = async (req, res) => {
  try {
    const result = await vehicleRegistrationService.getVehicleByVehicleNumber(
      req.body,
    );
    return res.status(200).json({
      success: true,
      message: "Vehicle Details Fetched successfully",
      data: result,
    });
  } catch (err) {
    return res.status(err.statusCode || 500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports.getAllVehicleDetails = async (req, res) => {
  try {
    const result = await vehicleRegistrationService.getAllVehicle(req.query);
    return res.status(200).json({
      success: true,
      message: "Vehicle Fetched successfully",
      data: result.vehicles,
      pagination: result.pagination,
    });
  } catch (err) {
    return res.status(err.statusCode || 500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports.updateVehicleDetails = async (req, res) => {
  try {
    const { vehicleNumber } = req.params;
    const result = await vehicleRegistrationService.updateVehicle(
      vehicleNumber,
      req.body,
    );
    return res.status(201).json({
      success: true,
      message: "Vehicle updated successfully",
      data: result,
    });
  } catch (err) {
    return res.status(err.statusCode || 500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports.deleteVehicleDetails = async (req, res) => {
  try {
    const { vehicleNumber } = req.params;
    const result =
      await vehicleRegistrationService.deleteVehicle(vehicleNumber);
    return res.status(200).json({
      success: true,
      message: "Vehicle Deleted successfully",
      data: result,
    });
  } catch (err) {
    return res.status(err.statusCode || 500).json({
      success: false,
      message: err.message,
    });
  }
};
