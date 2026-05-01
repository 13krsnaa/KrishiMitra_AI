const cloudinary = require("cloudinary").v2;

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

class UploadService {
  /**
   * Upload file to Cloudinary
   */
  async uploadFile(fileBuffer, filename, folder = "krishi-mitra") {
    try {
      return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          {
            folder,
            resource_type: "auto",
            public_id: filename.split(".")[0],
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          },
        );

        uploadStream.end(fileBuffer);
      });
    } catch (error) {
      throw Object.assign(new Error(`Upload failed: ${error.message}`), {
        statusCode: 500,
      });
    }
  }

  /**
   * Upload multiple files to Cloudinary
   */
  async uploadMultiple(files, folder = "krishi-mitra/crops") {
    try {
      const uploadPromises = files.map((file) =>
        this.uploadFile(file.buffer, file.originalname, folder),
      );
      const results = await Promise.all(uploadPromises);
      return results.map((r) => ({
        url: r.secure_url,
        publicId: r.public_id,
        width: r.width,
        height: r.height,
      }));
    } catch (error) {
      throw error;
    }
  }

  /**
   * Delete file from Cloudinary
   */
  async deleteFile(publicId) {
    try {
      const result = await cloudinary.uploader.destroy(publicId);
      return result;
    } catch (error) {
      throw Object.assign(new Error(`Delete failed: ${error.message}`), {
        statusCode: 500,
      });
    }
  }
}

module.exports = new UploadService();
