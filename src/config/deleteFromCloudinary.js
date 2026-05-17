const cloudinary = require("./cloudinary");

const deleteFromCloudinary = async (publicId) => {
  if (!publicId) {
    console.warn("⚠️ No publicId provided for deletion");
    return;
  }
  try {
    const result = await cloudinary.uploader.destroy(publicId, { resource_type: "raw" });
    return result;
  } catch (error) {
    console.error("❌ Cloudinary deletion failed:", error.message);
  }
};

module.exports = deleteFromCloudinary;