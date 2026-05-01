const express = require("express");
const multer = require("multer");
const uploadController = require("./upload.controller");
const { authenticate } = require("../../middleware/auth");

const router = express.Router();

// Configure multer for memory storage
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB
  },
  fileFilter: (req, file, cb) => {
    // Only allow image files
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  },
});

// Routes
router.post(
  "/image",
  authenticate,
  upload.single("file"),
  uploadController.uploadImage
);

router.post(
  "/images",
  authenticate,
  upload.array("files", 10), // Max 10 files
  uploadController.uploadImages
);

router.delete(
  "/image/:publicId",
  authenticate,
  uploadController.deleteImage
);

module.exports = router;
