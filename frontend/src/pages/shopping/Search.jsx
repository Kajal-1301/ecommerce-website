import ProductDetailsDialog from "@/components/shopping/ProductDetails";
import ShoppingProductTile from "@/components/shopping/ProductTile";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import { fetchProductDetails } from "@/store/shop/products-slice";
import { getSearchResults, resetSearchResults } from "@/store/shop/search-slice";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";


function SearchProducts() {
  const [keyword, setKeyword] = useState("");
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);


  const dispatch = useDispatch();

  const { searchResults = [], isLoading } = useSelector(
    (state) => state.shopSearch
  );

  const { productDetails } = useSelector(
    (state) => state.shopProducts
  );

  const { user } = useSelector((state) => state.auth);

  const { cartItems } = useSelector((state) => state.shopCart);

  const getCartItems = cartItems?.items || [];

  // Search products after the user stops typing

  useEffect(() => {
    const trimmedKeyword = keyword.trim();

    if (trimmedKeyword.length <= 3) {
      dispatch(resetSearchResults());
      return;
    }

    const timer = setTimeout(() => {
      dispatch(getSearchResults(trimmedKeyword));
    }, 500);

    return () => clearTimeout(timer);

  }, [keyword, dispatch]);

  // Add product to cart

  function handleAddtoCart(getCurrentProductId, getTotalStock) {
    if (!user?.id) {
      toast.add({
        title: "Please log in to add products to your cart",
        type: "error",
      });
      return;
    }

    const existingCartItem = getCartItems.find(
      (item) =>
        String(item.productId?._id || item.productId) ===
        String(getCurrentProductId)
    );

    if (existingCartItem) {
      if (existingCartItem.quantity + 1 > getTotalStock) {
        toast.add({
          title: `Only ${getTotalStock} items are available in stock`,
          type: "error",
        });
        return;
      }
    }

    dispatch(
      addToCart({
        userId: user.id,
        productId: getCurrentProductId,
        quantity: 1,
      })
    ).then((data) => {
      if (data?.payload?.success) {
        dispatch(fetchCartItems(user.id));

        toast.add({
          title: "Product added to cart",
          type: "success",
        });
      } else {
        toast.add({
          title:
            data?.payload?.message || "Failed to add product to cart",
          type: "error",
        });
      }
    });
  }

  // Fetch product details

  function handleGetProductDetails(getCurrentProductId) {
    dispatch(fetchProductDetails(getCurrentProductId));
  }

  // Open product details dialog when product details are available

  useEffect(() => {
    if (productDetails !== null) {
      setOpenDetailsDialog(true);
    }
  }, [productDetails]);

  return (
    <div className="container mx-auto md:px-6 px-4 py-8">
      <div className="flex justify-center mb-8">
        <div className="w-full flex items-center">
          <Input
            value={keyword}
            name="keyword"
            onChange={(event) => setKeyword(event.target.value)}
            className="py-6"
            placeholder="Search Products..."
          />
        </div>
      </div>

      {isLoading ? (
        <p className="text-center text-muted-foreground">
          Searching products...
        </p>
      ) : keyword.trim().length > 3 && searchResults.length === 0 ? (
        <h1 className="text-2xl font-bold">
          No results found!
        </h1>
      ) : null}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {searchResults.map((item) => (
          <ShoppingProductTile
            key={item._id}
            handleAddtoCart={handleAddtoCart}
            product={item}
            handleGetProductDetails={handleGetProductDetails}
          />
        ))}
      </div>

      <ProductDetailsDialog
        open={openDetailsDialog}
        setOpen={setOpenDetailsDialog}
        productDetails={productDetails}
      />
    </div>
  );
}

export default SearchProducts;
