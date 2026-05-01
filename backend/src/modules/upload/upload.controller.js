const uploadService = require("./upload.service");

class UploadController {
  /**
   * Upload single image
   * POST /api/upload/image
   */
  async uploadImage(req, res, next) {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No file provided" });
      }

      console.log('📸 Uploading single image:', req.file.originalname);

      const result = await uploadService.uploadFile(
        req.file.buffer,
        req.file.originalname,
        "krishi-mitra/crops",
      );

      console.log('✅ Single image uploaded:', result.secure_url);

      return res.status(200).json({
        success: true,
        url: result.secure_url,
        publicId: result.public_id,
        width: result.width,
        height: result.height,
      });
    } catch (error) {
      console.error('❌ Single image upload error:', error.message);
      next(error);
    }
  }

  /**
   * Upload multiple images
   * POST /api/upload/images
   */
  async uploadImages(req, res, next) {
    try {
      if (!req.files || req.files.length === 0) {
        return res.status(400).json({ error: "No files provided" });
      }

      console.log('📸 Uploading multiple images:', req.files.length, 'files');

      const results = await uploadService.uploadMultiple(
        req.files,
        "krishi-mitra/crops",
      );

      console.log('✅ Multiple images uploaded:', results.length, 'images');

      return res.status(200).json({
        success: true,
        images: results,
      });
    } catch (error) {
      console.error('❌ Multiple images upload error:', error.message);
      next(error);
    }
  }

  /**
   * Delete image from Cloudinary
   * DELETE /api/upload/image/:publicId
   */
  async deleteImage(req, res, next) {
    try {
      const { publicId } = req.params;

      if (!publicId) {
        return res.status(400).json({ error: "Public ID required" });
      }

      await uploadService.deleteFile(publicId);

      return res.status(200).json({
        success: true,
        message: "Image deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new UploadController();
