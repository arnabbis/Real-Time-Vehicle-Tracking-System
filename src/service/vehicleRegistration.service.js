const vehicleRegistrationModel = require("../model/vehicle.model");
const ApiError = require("../util/ApiError");

module.exports.registerVehicle = async (data) => {
  try {
    if (!data || Object.keys(data).length == 0) {
      throw new ApiError("Request body cannot be empty", 400);
    }
    const {
      vehicleNumber,
      vehicleName,
      vehicleType,
      driver,
      vendor,
      route,
      subRoute,
      isVehicleOnboarded,
      isDeleted,
      isVehicleInMaintenance,
    } = data;

    if (!vehicleNumber || !vehicleName || !vehicleType) {
      throw new ApiError(
        "Vehicle number, vehicle name and vehicle type are required",
        400,
      );
    }

    if (typeof vehicleNumber !== "string" || !vehicleNumber.trim()) {
      throw new ApiError("Invalid vehicle number", 400);
    }

    if (typeof vehicleName !== "string" || !vehicleName.trim()) {
      throw new Error("Invalid vehicle name", 400);
    }

    const normalizedVehicleNumber = vehicleNumber.trim().toUpperCase();

    const normalizedVehicleType = vehicleType.trim().toUpperCase();

    const allowedVehicleTypes = ["TRUCK", "VAN", "BIKE", "CAR"];

    if (!allowedVehicleTypes.includes(vehicleType)) {
      throw new ApiError("Invalid vehicle type", 400);
    }

    const checkExistingVehicle = await vehicleRegistrationModel.findOne({
      vehicleNumber: normalizedVehicleNumber,
    });
    if (checkExistingVehicle) {
      throw new ApiError(
        "This Vehicle Is Already Present With This Vehicle Number",
        409,
      );
    }

    const createVehicle = new vehicleRegistrationModel({
      vehicleNumber: normalizedVehicleNumber,
      vehicleName: vehicleName.trim(),
      vehicleType: normalizedVehicleType,
      driver: driver,
      vendor: vendor,
      route: route,
      subRoute: subRoute,
      isVehicleOnboarded: false,
      isDeleted: false,
      isVehicleInMaintenance: false,
    });
    return await createVehicle.save();
  } catch (err) {
    console.log("Error while creating vehicle...", err.message);
    throw new ApiError(err.message, 500);
  }
};

module.exports.getVehicleByVehicleNumber = async (data) => {
  try {
    if (!data || Object.keys(data).length == 0) {
      throw new ApiError("Request body cannot be empty", 400);
    }
    const { operation } = data;
    if (!operation) {
      throw new ApiError("Operation Is Required", 400);
    }
    let result;
    switch (operation) {
      case "getByVehicleNumber": {
        const { vehicleNumber } = data;

        if (typeof vehicleNumber !== "string" || !vehicleNumber.trim()) {
          throw new ApiError("Valid vehicle number is required", 400);
        }

        result = vehicleRegistrationModel.findOne({
          vehicleNumber: vehicleNumber.trim().toUpperCase(),
          isDeleted: false,
        });

        break;
      }

      case "getByVehicleNumbers": {
        const { vehicleNumbers } = data;

        if (!Array.isArray(vehicleNumbers) || vehicleNumbers.length === 0) {
          throw new ApiError("Vehicle numbers must be a non-empty array", 400);
        }
        const normalizedVehicleNumbers = vehicleNumbers.map((number) => {
          if (typeof number !== "string" || !number.trim()) {
            throw new ApiError("Invalid vehicle number in array", 400);
          }
          return number.trim().toUpperCase();
        });

        result = vehicleRegistrationModel.find({
          vehicleNumber: { $in: normalizedVehicleNumbers },
          isDeleted: false,
        });
        break;
      }

      default:
        throw new ApiError("Invalid operation", 400);
    }

    if (!result || (Array.isArray(result) && result.length === 0)) {
      throw new ApiError("Vehicle not found", 404);
    }

    return result;
  } catch (err) {
    console.log("Error While Getting Data By Vehicle...", err.message);
    throw new ApiError(err.message, 500);
  }
};
