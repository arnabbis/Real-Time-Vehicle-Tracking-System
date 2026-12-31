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
    if (err instanceof ApiError) {
      throw err;
    }

    if (err.code === 11000) {
      throw new ApiError("Vehicle number already exists", 409);
    }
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
    if (err instanceof ApiError) {
      throw err;
    }
    throw new ApiError(err.message, 500);
  }
};

module.exports.getAllVehicle = async (data) => {
  try {
    let { page = 1, limit = 10 } = data || {};
    page = Number(page);
    limit = Number(limit);
    if (
      !Number.isInteger(page) ||
      !Number.isInteger(limit) ||
      page < 1 ||
      limit < 1
    ) {
      throw new ApiError("Invalid pagination parameters", 400);
    }
    if (limit > 100) {
      throw new ApiError("Maximum limit allowed is 100", 400);
    }

    const skip = (page - 1) * limit;
    const [vehicles, totalRecords] = await Promise.all([
      vehicleRegistrationModel
        .find({ isDeleted: false })
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),

      vehicleRegistrationModel.countDocuments({ isDeleted: false }),
    ]);

    const totalPages = Math.ceil(totalRecords / limit);
    return {
      vehicles,
      pagination: {
        currentPage: page,
        limit,
        totalRecords,
        totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1 && totalPages > 0,
      },
    };
  } catch (err) {
    console.log("Error While Getting Data By Vehicle...", err.message);
    if (err instanceof ApiError) {
      throw err;
    }
    throw new ApiError(err.message, 500);
  }
};

module.exports.updateVehicle = async (vehicleNumber, data) => {
  try {
    if (!vehicleNumber || typeof vehicleNumber !== "string") {
      throw new ApiError("Valid vehicle number is required", 400);
    }

    if (!data || Object.keys(data).length == 0) {
      throw new ApiError("Request body cannot be empty", 400);
    }

    const allowedFields = [
      "vehicleName",
      "vehicleType",
      "driver",
      "vendor",
      "route",
      "subRoute",
      "isVehicleInMaintenance",
    ];

    const invalidFields = Object.keys(data).filter(
      (keys) => !allowedFields.includes(keys),
    );
    if (invalidFields.length > 0) {
      throw new ApiError(
        `Fields cannot be updated: ${invalidFields.join(", ")}`,
        400,
      );
    }
    const updateData = {};
    if (data.vehicleName !== undefined) {
      if (typeof vehicleName !== "string" || !data.vehicleName.trim()) {
        throw new ApiError("Invalid vehicle name", 400);
      }
      updateData.vehicleName = data.vehicleName.trim();
    }

    if (data.vehicleType !== undefined) {
      if (typeof data.vehicleType !== "string") {
        throw new ApiError("Invalid vehicle type", 400);
      }

      const vehicleType = data.vehicleType.trim().toUpperCase();
      const allowedVehicleTypes = ["TRUCK", "VAN", "BIKE", "CAR"];
      if (!allowedVehicleTypes.includes(vehicleType)) {
        throw new ApiError("Invalid vehicle type", 400);
      }
      updateData.vehicleType = vehicleType;
    }
    const stringFields = ["driver", "vendor", "route", "subRoute"];
    for (let ele of stringFields) {
      if (data[ele] !== undefined) {
        if (typeof data[ele] !== "string" || !data[ele].trim()) {
          throw new ApiError(`Invalid ${ele}`, 400);
        }
        updateData[ele] = data[ele].trim();
      }
    }

    if (data.isVehicleInMaintenance !== undefined) {
      if (typeof data.isVehicleInMaintenance !== "boolean") {
        throw new ApiError("isVehicleInMaintenance must be a boolean", 400);
      }

      updateData.isVehicleInMaintenance = data.isVehicleInMaintenance;
    }

    const updateVehicleDetails =
      await vehicleRegistrationModel.findOneAndUpdate(
        {
          vehicleNumber: vehicleNumber.trim().toUpperCase(),
          isDeleted: false,
        },
        { $set: updateData },
        { new: true, runValidators: true },
      );

    if (!updateVehicleDetails) {
      throw new ApiError("Vehicle not found", 404);
    }

    return updateVehicleDetails;
  } catch (err) {
    console.log("Error While Updating Data By Vehicle...", err.message);
    if (err instanceof ApiError) {
      throw err;
    }
    throw new ApiError(err.message, 500);
  }
};

module.exports.deleteVehicle = async (data) => {
  try {
    const { vehicleNumber } = data || {};

    if (typeof vehicleNumber !== "string" || vehicleNumber.trim() === "") {
      throw new ApiError("Invalid vehicle number", 400);
    }

    const findVehcileAndDelete =
      await vehicleRegistrationModel.findOneAndUpdate(
        {
          vehicleNumber: vehicleNumber.trim().toUpperCase(),
          isDeleted: false,
        },
        { $set: { isDeleted: true } },
        { new: true, runValidators: true },
      );

    if (!findVehcileAndDelete) {
      throw new ApiError("Vehicle not found", 404);
    }

    return findVehicleAndDelete;
  } catch (err) {
    console.log("Error While Deleteing Vehicle...", err.message);
    if (err instanceof ApiError) {
      throw err;
    }
    throw new ApiError(err.message, 500);
  }
};
