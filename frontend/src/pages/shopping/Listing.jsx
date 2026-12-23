
import { ArrowUpDownIcon } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { toast } from "@/components/ui/toast";
import { sortOptions } from "@/config";

import ShoppingProductTile from "@/components/shopping/ProductTile";
import ProductFilter from "@/components/shopping/Filter";
import ProductDetailsDialog from "@/components/shopping/ProductDetails";

import {
  addToCart,
  fetchCartItems,
} from "@/store/shop/cart-slice/index";

import {
  fetchAllFilteredProducts,
  fetchProductDetails,
} from "@/store/shop/products-slice/index";


function ShoppingListing() {
  const dispatch = useDispatch();

  const { productList, productDetails } = useSelector((state) => state.shopProducts);

  const { cartItems } = useSelector((state) => state.shopCart);

  const { user } = useSelector((state) => state.auth);

  const [sort, setSort] = useState("price-lowtohigh");

  const [searchParams, setSearchParams] = useSearchParams();

  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);

  // Convert URL parameters into filter object

  const filterString = searchParams.toString();

  const filters = useMemo(() => {
    const params = new URLSearchParams(filterString);
    const filterObject = {};

    for (const [key, value] of params.entries()) {
      filterObject[key] = value.split(",");
    }

    return filterObject;
  }, [filterString]);


  // Handle sorting
  function handleSort(value) {
    setSort(value);
  }


  // Handle filters
  function handleFilter(sectionId, option) {
    const currentOptions = filters[sectionId] || [];

    const updatedOptions = currentOptions.includes(option)
      ? currentOptions.filter((item) => item !== option)
      : [...currentOptions, option];

    const updatedParams = new URLSearchParams(searchParams);

    if (updatedOptions.length > 0) {
      updatedParams.set(sectionId, updatedOptions.join(","));
    } else {
      updatedParams.delete(sectionId);
    }

    setSearchParams(updatedParams);
  }


  // Fetch product details

  function handleGetProductDetails(productId) {
    dispatch(fetchProductDetails(productId));
  }


  // Add product to cart

  function handleAddtoCart(productId, totalStock) {
    if (!user?.id) {
      toast.add({
        title: "Please log in or sign up before adding items to your cart",
        type: "error",
      });
      return;
    }

    const items = cartItems?.items || [];

    const existingItem = items.find(
      (item) => item.productId === productId
    );

    if (existingItem && existingItem.quantity + 1 > totalStock) {
      toast.add({
        title: `Only ${existingItem.quantity} quantity can be added for this item`,
        type: "error",
      });

      return;
    }

    dispatch(
      addToCart({
        userId: user?.id,
        productId,
        quantity: 1,
      })
    ).then((data) => {
      if (data?.payload?.success) {
        dispatch(fetchCartItems(user?.id));

        toast.add({
          title: "Product is added to cart",
          type: "success",
        });
      } else {
        toast.add({
          title:
            typeof data?.payload === "string"
              ? data.payload
              : data?.payload?.message || "Failed to add product to cart",
          type: "error",
        });
      }
    });
  }


  // Fetch products whenever filters or sorting change
  useEffect(() => {
    dispatch(
      fetchAllFilteredProducts({
        filterParams: filters,
        sortParams: sort,
      })
    );
  }, [dispatch, filterString, sort]);


  // Open product details dialog
  useEffect(() => {
    if (productDetails !== null) {
      setOpenDetailsDialog(true);
    }
  }, [productDetails]);


  return (
    <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-6 p-4 md:p-6">

      <ProductFilter
        filters={filters}
        handleFilter={handleFilter}
      />

      <div className="bg-background w-full min-w-0 rounded-lg shadow-sm">

        {/* Header */}
        <div className="p-4 border-b flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

          {/* Title and product count */}
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-extrabold whitespace-nowrap">
              All Products
            </h2>

            <span className="text-sm text-muted-foreground whitespace-nowrap">
              {productList?.length} Products
            </span>
          </div>

          {/* Sort button */}
          <div className="flex justify-end">
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-1"
                  >
                    <ArrowUpDownIcon className="h-4 w-4" />
                    <span>Sort by</span>
                  </Button>
                }
              />

              <DropdownMenuContent align="end" className="w-50">
                <DropdownMenuRadioGroup
                  value={sort}
                  onValueChange={handleSort}
                >
                  {sortOptions.map((sortItem) => (
                    <DropdownMenuRadioItem
                      value={sortItem.id}
                      key={sortItem.id}
                    >
                      {sortItem.label}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">

          {productList && productList.length > 0 ? (
            productList.map((productItem) => (
              <ShoppingProductTile
                key={productItem._id}
                handleGetProductDetails={handleGetProductDetails}
                product={productItem}
                handleAddtoCart={handleAddtoCart}
              />
            ))
          ) : (
            <p className="col-span-full text-center py-10 text-muted-foreground">
              No products found.
            </p>
          )}

        </div>
      </div>


      <ProductDetailsDialog
        open={openDetailsDialog}
        setOpen={setOpenDetailsDialog}
        productDetails={productDetails}
      />

    </div>
  );
}

export default ShoppingListing;
