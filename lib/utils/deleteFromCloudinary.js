const cloudinary = require("../cloudinary")

const deleteFromCloudinary = async(publicId) => {
    try {
        await cloudinary.uploader.destroy(publicId,{resource_type:"raw"})
    } catch (error) {
        console.error("Cloudinary deletion failed", error.message)
    }
}
module.exports = deleteFromCloudinary