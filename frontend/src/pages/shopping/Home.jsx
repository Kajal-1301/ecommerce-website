import { Button } from "@/components/ui/button";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllFilteredProducts, fetchProductDetails } from "@/store/shop/products-slice";
import ShoppingProductTile from "@/components/shopping/ProductTile";
import { useNavigate } from "react-router-dom";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import { toast } from "@/components/ui/toast";
import ProductDetailsDialog from "@/components/shopping/ProductDetails";
import { getFeatureImages } from "@/store/common-Slice";

// Category images
import menImage from "../../assets/categories/Men's shirt.png";
import womenImage from "../../assets/categories/Girls dress.png";
import kidsImage from "../../assets/categories/Kids hoodie.png";
import accessoriesImage from "../../assets/categories/bag.png";
import footwearImage from "../../assets/categories/shoes.png";

// Brand logos
import nikeLogo from "../../assets/brands/nike.png";
import adidasLogo from "../../assets/brands/adidas.png";
import pumaLogo from "../../assets/brands/puma.png";
import levisLogo from "../../assets/brands/levi's.png";
import zaraLogo from "../../assets/brands/zara.png";
import hmLogo from "../../assets/brands/h&m.png";

const categoriesWithIcon = [
  { id: "men", label: "Men", image: menImage },
  { id: "women", label: "Women", image: womenImage },
  { id: "kids", label: "Kids", image: kidsImage },
  { id: "accessories", label: "Accessories", image: accessoriesImage },
  { id: "footwear", label: "Footwear", image: footwearImage },
];

const brandsWithIcon = [
  { id: "nike", label: "Nike", image: nikeLogo },
  { id: "adidas", label: "Adidas", image: adidasLogo },
  { id: "puma", label: "Puma", image: pumaLogo },
  { id: "levi", label: "Levi's", image: levisLogo },
  { id: "zara", label: "Zara", image: zaraLogo },
  { id: "h&m", label: "H&M", image: hmLogo },
];
function ShoppingHome() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { productList, productDetails } = useSelector(
    (state) => state.shopProducts
  );
  const { featureImageList } = useSelector((state) => state.commonFeature);

  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);

  const { user, isAuthenticated } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleNavigateToListingPage(getCurrentItem, section) {
    navigate(`/shop/listing?${section}=${getCurrentItem.id}`);
  }
  function handleGetProductDetails(getCurrentProductId) {
    dispatch(fetchProductDetails(getCurrentProductId));
  }

  function handleAddtoCart(getCurrentProductId) {
    // Check whether user is logged in
    if (!isAuthenticated || !user?.id) {
      toast.add({
        title: "Please log in or sign up before adding items to your cart",
        type: "error",
      });
      navigate("/auth/login");
      return;
    }

    dispatch(
      addToCart({
        userId: user?.id,
        productId: getCurrentProductId,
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

  useEffect(() => {
    if (productDetails !== null) setOpenDetailsDialog(true);
  }, [productDetails]);

  useEffect(() => {
    if (!featureImageList?.length) return;

    const timer = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % featureImageList.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [featureImageList]);

  useEffect(() => {
    dispatch(
      fetchAllFilteredProducts({
        filterParams: {},
        sortParams: "price-lowtohigh",
      })
    );
  }, [dispatch]);


  useEffect(() => {
    dispatch(getFeatureImages());
  }, [dispatch]);

  return (
    <div className="flex flex-col min-h-screen">
      <div className="relative w-full overflow-hidden bg-[#f5f3f0] aspect-4/3 sm:aspect-16/7 lg:aspect-16/6">
        {featureImageList && featureImageList.length > 0 &&
          featureImageList.map((slide, index) => (
            <img
              src={slide?.image}
              key={index}
              alt={`Featured collection ${index + 1}`}
              className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-700 ${index === currentSlide ? "opacity-100" : "opacity-0"
                }`}
            />
          ))}

        {featureImageList?.length > 1 && (
          <>
            <Button
              variant="outline"
              size="icon"
              onClick={() =>
                setCurrentSlide(
                  (prevSlide) =>
                    (prevSlide - 1 + featureImageList.length) %
                    featureImageList.length
                )
              }
              className="absolute top-1/2 left-3 sm:left-5 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full shadow-md"
            >
              <ChevronLeftIcon className="w-4 h-4" />
            </Button>

            <Button
              variant="outline"
              size="icon"
              onClick={() =>
                setCurrentSlide(
                  (prevSlide) => (prevSlide + 1) % featureImageList.length
                )
              }
              className="absolute top-1/2 right-3 sm:right-5 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full shadow-md"
            >
              <ChevronRightIcon className="w-4 h-4" />
            </Button>
          </>
        )}
      </div>

      {/* Shop by category  */}

      <section className="py-10 sm:py-14 bg-[#f7f7f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">
            Shop by Category
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
            {categoriesWithIcon.map((categoryItem) => (
              <Card
                key={categoryItem.id}
                onClick={() =>
                  handleNavigateToListingPage(categoryItem, "category")
                }
                className="group cursor-pointer border border-gray-200 bg-white rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <CardContent className="flex flex-col items-center justify-center p-6 sm:p-8">

                  <img
                    src={categoryItem.image}
                    alt={categoryItem.label}
                    className="w-24 h-24 sm:w-28 sm:h-28 object-contain mb-3 group-hover:scale-110 transition-transform duration-300"
                  />

                  <span className="font-semibold text-sm sm:text-base">
                    {categoryItem.label}
                  </span>

                </CardContent>
              </Card>
            ))}
          </div>

        </div>
      </section>

      {/* Shop by brand  */}

      <section className="py-10 sm:py-14 bg-[#eef0f3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">
            Shop by Brand
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
            {brandsWithIcon.map((brandItem) => (
              <Card
                key={brandItem.id}
                onClick={() =>
                  handleNavigateToListingPage(brandItem, "brand")
                }
                className="group cursor-pointer border border-gray-200 bg-white rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <CardContent className="flex flex-col items-center justify-center p-6 sm:p-8">

                  <img
                    src={brandItem.image}
                    alt={brandItem.label}
                    className="w-28 h-16 sm:w-32 sm:h-20 object-contain mb-3 group-hover:scale-110 transition-transform duration-300"
                  />

                  <span className="font-semibold text-sm sm:text-base">
                    {brandItem.label}
                  </span>

                </CardContent>
              </Card>
            ))}
          </div>

        </div>
      </section>

      {/* Featured products  */}

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">
            Feature Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">

            {productList && productList.length > 0
              ? productList.map((productItem) => (
                <ShoppingProductTile
                  key={productItem._id}
                  handleGetProductDetails={handleGetProductDetails}
                  product={productItem}
                  handleAddtoCart={handleAddtoCart}
                />
              ))
              : null}

          </div>

        </div>
      </section>

      <ProductDetailsDialog
        open={openDetailsDialog}
        setOpen={setOpenDetailsDialog}
        productDetails={productDetails}
      />
    </div>
  );
}

export default ShoppingHome;