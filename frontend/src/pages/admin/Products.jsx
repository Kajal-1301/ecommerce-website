import ProductImageUpload from "@/components/admin/ImageUpload";
import AdminProductTile from "@/components/admin/ProductTile";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { toast } from "@/components/ui/toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { addNewProduct, deleteProduct, editProduct, fetchAllProducts } from "@/store/admin/products-slice";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const initialFormData = {
  image: null,
  title: "",
  description: "",
  category: "",
  brand: "",
  price: "",
  salePrice: "",
  totalStock: "",
  averageReview: 0,
};

function AdminProducts() {
  const [openCreateProductsDialog, setOpenCreateProductsDialog] =
    useState(false);

  const [formData, setFormData] = useState(initialFormData);

  const [imageFile, setImageFile] = useState(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState("");
  const [imageLoadingState, setImageLoadingState] = useState(false);

  const [currentEditedId, setCurrentEditedId] = useState(null);

  const { productList } = useSelector((state) => state.adminProducts);

  const dispatch = useDispatch();



  // Handle input changes

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value })
  }

  // Submit form

  function onSubmit(e) {
    e.preventDefault();

    if (currentEditedId !== null) {

      // EDIT PRODUCT

      dispatch(editProduct({ id: currentEditedId, formData, }))
        .then((data) => {
          if (data?.payload?.success) {
            dispatch(fetchAllProducts());

            setFormData(initialFormData);
            setOpenCreateProductsDialog(false);
            setCurrentEditedId(null);

            toast.add({
              title: "Product updated successfully",
              type: "success"
            });
          }
        });
    } else {

      // ADD PRODUCT

      dispatch(addNewProduct({ ...formData, image: uploadedImageUrl, }))
        .then((data) => {
          if (data?.payload?.success) {
            dispatch(fetchAllProducts());

            setOpenCreateProductsDialog(false);
            setImageFile(null);
            setUploadedImageUrl("");
            setFormData(initialFormData);

            toast.add({
              title: "Product added successfully",
              type: "success",
            });
          }
        });
    }
  }

  // Delete product

  function handleDelete(productId) {
    dispatch(deleteProduct(productId)).then((data) => {
      if (data?.payload?.success) {
        dispatch(fetchAllProducts());

        toast.add({
          title: "Product deleted successfully",
          type: "success",
        });
      }
    });
  }

  // Check whether all required fields are filled

  function isFormValid() {
    return (
      formData.title.trim() !== "" &&
      formData.description.trim() !== "" &&
      formData.category.trim() !== "" &&
      formData.brand.trim() !== "" &&
      formData.price !== "" &&
      formData.salePrice !== "" &&
      formData.totalStock !== ""
    );
  }

  // Fetch products when page loads

  useEffect(() => {
    dispatch(fetchAllProducts());
  }, [dispatch]);

  return (
    <div className="px-4">
      {/* Add Product Button */}

      <div className="mb-5 flex w-full justify-end">
        <Button onClick={() => setOpenCreateProductsDialog(true)}>
          Add New Product
        </Button>
      </div>

      {/* Product List */}

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {productList && productList.length > 0
          ? productList.map((productItem) => (
            <AdminProductTile
              key={productItem._id}
              setFormData={setFormData}
              setOpenCreateProductsDialog={setOpenCreateProductsDialog}
              setCurrentEditedId={setCurrentEditedId}
              product={productItem}
              handleDelete={handleDelete}
            />
          ))
          : null}
      </div>

      {/* Add/Edit Product Sheet */}

      <Sheet
        open={openCreateProductsDialog}
        onOpenChange={() => {
          setOpenCreateProductsDialog(false);
          setCurrentEditedId(null);
          setFormData(initialFormData);
          setImageFile(null);
          setUploadedImageUrl("");
        }}
      >
        <SheetContent side="right" className="overflow-auto p-4">
          <SheetHeader>
            <SheetTitle>
              {currentEditedId !== null
                ? "Edit Product"
                : "Add New Product"}
            </SheetTitle>
          </SheetHeader>

          {/* Product Image */}

          <ProductImageUpload
            imageFile={imageFile}
            setImageFile={setImageFile}
            uploadedImageUrl={uploadedImageUrl}
            setUploadedImageUrl={setUploadedImageUrl}
            setImageLoadingState={setImageLoadingState}
            imageLoadingState={imageLoadingState}
            isEditMode={currentEditedId !== null}
          />

          {/* Product Form */}

          <form onSubmit={onSubmit} className="space-y-5 py-6">

            {/* Title */}
            <div>
              <label className="mb-1 block text-sm font-medium">
                Product Title
              </label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter product title"
                className="w-full rounded-md border px-3 py-2"
              />
            </div>

            {/* Description */}

            <div>
              <label className="mb-1 block text-sm font-medium">
                Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter product description"
                rows="4"
                className="w-full rounded-md border px-3 py-2"
              />
            </div>

            {/* Category */}

            <div>
              <label className="mb-1 block text-sm font-medium">
                Category
              </label>

              <Select
                value={formData.category}
                onValueChange={(value) =>
                  setFormData({
                    ...formData,
                    category: value,
                  })
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="men">Men</SelectItem>
                  <SelectItem value="women">Women</SelectItem>
                  <SelectItem value="kids">Kids</SelectItem>
                  <SelectItem value="footwear">Footwear</SelectItem>
                  <SelectItem value="accessories">Accessories</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Brand */}

            <div>
              <label className="mb-1 block text-sm font-medium">
                Brand
              </label>

              <Select
                value={formData.brand}
                onValueChange={(value) =>
                  setFormData({
                    ...formData,
                    brand: value,
                  })
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select brand" />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="nike">Nike</SelectItem>
                  <SelectItem value="adidas">Adidas</SelectItem>
                  <SelectItem value="puma">Puma</SelectItem>
                  <SelectItem value="zara">Zara</SelectItem>
                  <SelectItem value="h&m">H&M</SelectItem>
                  <SelectItem value="levi">Levi's</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Price */}

            <div>
              <label className="mb-1 block text-sm font-medium">
                Price
              </label>

              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="Enter price"
                className="w-full rounded-md border px-3 py-2"
              />
            </div>

            {/* Sale Price */}

            <div>
              <label className="mb-1 block text-sm font-medium">
                Sale Price
              </label>

              <input
                type="number"
                name="salePrice"
                value={formData.salePrice}
                onChange={handleChange}
                placeholder="Enter sale price"
                className="w-full rounded-md border px-3 py-2"
              />
            </div>

            {/* Total Stock */}

            <div>
              <label className="mb-1 block text-sm font-medium">
                Total Stock
              </label>

              <input
                type="number"
                name="totalStock"
                value={formData.totalStock}
                onChange={handleChange}
                placeholder="Enter total stock"
                className="w-full rounded-md border px-3 py-2"
              />
            </div>

            {/* Submit Button */}

            <Button
              type="submit"
              disabled={!isFormValid() || imageLoadingState}
              className="w-full"
            >
              {currentEditedId !== null
                ? "Update Product"
                : "Add Product"}
            </Button>
          </form>
        </SheetContent>
      </Sheet>
    </div>
  );
}

export default AdminProducts;

