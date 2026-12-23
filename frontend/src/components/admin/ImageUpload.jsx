import { UploadCloudIcon, XIcon } from "lucide-react";
import { useEffect, useRef } from "react";
import axios from "axios";

import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { Skeleton } from "../ui/skeleton";

function ProductImageUpload({ imageFile, setImageFile, imageLoadingState, setUploadedImageUrl, setImageLoadingState, isEditMode }) {

  const inputRef = useRef(null);

  // When user selects an image

  function handleImageChange(event) {
    const file = event.target.files?.[0];

    if (file) {
      setImageFile(file);
    }
  }

  // Remove selected image

  function handleRemoveImage() {
    setImageFile(null);
    setUploadedImageUrl("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  // Upload image to Cloudinary

  async function uploadImage() {
    if (!imageFile) return;

    try {
      setImageLoadingState(true);

      const formData = new FormData();
      formData.append("my_file", imageFile);

      const response = await axios.post( "http://localhost:5000/api/admin/products/upload-image", formData );

      if (response.data.success) {
        setUploadedImageUrl(response.data.result.url);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setImageLoadingState(false);
    }
  }

  // Upload whenever imageFile changes

  useEffect(() => {
    if (imageFile) {
      uploadImage();
    }
  }, [imageFile]);

  return (
    <div className="mt-4 w-full">
      <Label className="mb-2 block text-lg font-semibold">
        Upload Image
      </Label>

      <div className="rounded-lg border-2 border-dashed p-4">
        <Input
          ref={inputRef}
          id="image-upload"
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleImageChange}
          disabled={isEditMode}
        />

        {/* No image selected */}

        {!imageFile && (
          <Label
            htmlFor="image-upload"
            className="flex h-32 cursor-pointer flex-col items-center justify-center"
          >
            <UploadCloudIcon className="mb-2 h-10 w-10" />

            <span>Click to upload image</span>
          </Label>
        )}

        {/* Image uploading */}

        {imageFile && imageLoadingState && (
          <Skeleton className="h-10 w-full" />
        )}

        {/* Image selected */}

        {imageFile && !imageLoadingState && (
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">
              {imageFile.name}
            </p>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={handleRemoveImage}
            >
              <XIcon className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductImageUpload;

