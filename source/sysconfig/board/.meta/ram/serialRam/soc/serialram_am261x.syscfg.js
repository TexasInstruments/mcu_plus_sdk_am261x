let common = system.getScript("/common");

let supported_serialRam_drivers = [
    {
        name: "ospi",
    },
];

let psramDevices = {
    "APS12808LOBMx": {
        name: "APS12808L-OBMx (16MB)",
        config: system.getScript("/board/ram/serialRam/APS12808L-OBMx.json"),
    },
    "IS67WVO8M8EDALL": {
        name: "IS67WVO8M8EDALL (8MB)",
        config: system.getScript("/board/ram/serialRam/IS67WVO8M8EDALL.json"),
    },
};

let defaultPsramDevice = "APS12808LOBMx";

function getDriverOptions()
{
    return supported_serialRam_drivers;
}

function getPsramDeviceOptions()
{
    let options = [];
    for (let device in psramDevices) {
        options.push({
            name: device,
            displayName: psramDevices[device].name,
        });
    }
    return options;
}

function getDefaultPsramName()
{
    return defaultPsramDevice;
}

function getDefaultPsramConfig()
{
    return psramDevices[defaultPsramDevice].config;
}

function getPsramConfig(deviceName)
{
    if (psramDevices[deviceName]) {
        return psramDevices[deviceName].config;
    }
    return getDefaultPsramConfig();
}

function getDefaultDevice()
{
    return "PSRAM";
}

exports = {
    getDriverOptions,
    getPsramDeviceOptions,
    getDefaultPsramName,
    getDefaultPsramConfig,
    getPsramConfig,
    getDefaultDevice,
};