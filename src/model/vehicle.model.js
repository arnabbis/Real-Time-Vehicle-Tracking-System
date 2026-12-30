const mongoose = require("mongoose");

const vehicle = new mongoose.Schema({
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
        required: true
    },

    driver: {
        type: String,
        required: true
    },

    vendor: {
        type: String,
        required: true
    },

    route: {
        type: String,
        required: true
    },

    subRoute: {
        type: String,
        required: true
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
},{timeStamps:true})