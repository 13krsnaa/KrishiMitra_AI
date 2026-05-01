/**
 * Image Upload Service (via Backend)
 * Uploads images through the backend API which handles Cloudinary integration
 */

import { http } from "../client";

/**
 * Upload image file via backend API
 * @param {File} file - Image file to upload
 * @returns {Promise<string>} - Cloudinary image URL
 */
export const uploadImage = async (file) => {
  try {
    const formData = new FormData();
    formData.append("file", file);

    const response = await http.post("/upload/image", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    if (!response.data?.url) {
      throw new Error("Invalid response from server - no URL returned");
    }

    return response.data.url;
  } catch (error) {
    console.error("Image upload error:", error);
    const errorMsg = error?.response?.data?.message || error?.message || "Image upload failed";
    throw new Error(errorMsg);
  }
};

/**
 * Upload multiple images via backend API
 * @param {File[]} files - Array of image files
 * @returns {Promise<string[]>} - Array of Cloudinary image URLs
 */
export const uploadImages = async (files) => {
  try {
    if (!files || files.length === 0) {
      throw new Error("No files to upload");
    }

    const formData = new FormData();
    files.forEach((file) => {
      formData.append("files", file);
    });

    const response = await http.post("/upload/images", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    if (!response.data?.images || !Array.isArray(response.data.images)) {
      throw new Error("Invalid response from server - no images returned");
    }

    return response.data.images.map((img) => {
      if (!img.url) {
        throw new Error("Image response missing URL");
      }
      return img.url;
    });
  } catch (error) {
    console.error("Multiple upload error:", error);
    const errorMsg = error?.response?.data?.message || error?.message || "Multiple images upload failed";
    throw new Error(errorMsg);
  }
};

export default {
  uploadImage,
  uploadImages,
};
