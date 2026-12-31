
const mongoose = require("mongoose");

const vehicleRegistrationSchema = new mongoose.Schema(
    {
        vehicleNumber: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            uppercase: true
        },

        vehicleName: {
            type: String,
            required: true,
            trim: true
        },

        vehicleType: {
            type: String,
            required: true,
            trim: true
        },

        driver: {
            type: String,
            required: true,
            trim: true
        },

        vendor: {
            type: String,
            required: true,
            trim: true
        },

        route: {
            type: String,
            required: true,
            trim: true,
            uppercase: true
        },

        subRoute: {
            type: [String],
            default: []
        },

        isVehicleOnboarded: {
            type: Boolean,
            default: false
        },

        isDeleted: {
            type: Boolean,
            default: false
        },

        isVehicleInMaintenance: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true
    }
);

const vehicleRegistrationModel = mongoose.model(
    "Vehicle",
    vehicleRegistrationSchema
);

module.exports = vehicleRegistrationModel;
