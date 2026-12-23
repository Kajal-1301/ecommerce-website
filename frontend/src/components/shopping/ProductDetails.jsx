import { StarIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Button } from "../ui/button";
import { Dialog, DialogContent } from "../ui/dialog";
import { Separator } from "../ui/separator";
import { Input } from "../ui/input";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import { toast } from "../ui/toast";
import { setProductDetails } from "@/store/shop/products-slice";
import { Label } from "../ui/label";
import StarRatingComponent from "../common/StarRating";
import { useEffect, useState } from "react";
import { addReview, getReviews } from "@/store/shop/review-slice";

function ProductDetailsDialog({ open, setOpen, productDetails }) {
    const [reviewMsg, setReviewMsg] = useState("");
    const [rating, setRating] = useState(0);
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const { cartItems } = useSelector((state) => state.shopCart);
    const { reviews } = useSelector((state) => state.shopReview);


    function handleRatingChange(getRating) {
        setRating(getRating);
    }

    function handleAddToCart(getCurrentProductId, getTotalStock) {
        if (!user?.id) {
            toast.add({
                title: "Please log in or sign up before adding items to your cart",
                type: "error",
            });
            return;
        }

        let getCartItems = cartItems.items || [];

        if (getCartItems.length) {
            const indexOfCurrentItem = getCartItems.findIndex(
                (item) => item.productId === getCurrentProductId
            );
            if (indexOfCurrentItem > -1) {
                const getQuantity = getCartItems[indexOfCurrentItem].quantity;
                if (getQuantity + 1 > getTotalStock) {
                    toast.add({
                        title: `Only ₹{getQuantity} quantity can be added for this item`,
                        type: "error",
                    });
                    return;
                }
            }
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

    function handleDialogClose() {
        setOpen(false);
        dispatch(setProductDetails());
        setRating(0);
        setReviewMsg("");
    }

    function handleAddReview() {
        dispatch(
            addReview({
                productId: productDetails?._id,
                userId: user?.id,
                userName: user?.userName,
                reviewMessage: reviewMsg,
                reviewValue: rating,
            })
        ).then((data) => {
            if (addReview.fulfilled.match(data) && data.payload?.success) {
                setRating(0);
                setReviewMsg("");

                dispatch(getReviews(productDetails?._id));

                toast.add({
                    title: "Review added successfully!",
                    type: "success",
                });
            } else {
                toast.add({
                    title: typeof data.payload === "string"
                        ? data.payload
                        : data.payload?.message || "Failed to add review",
                    type: "error",
                });
            }
        });
    }

    useEffect(() => {
        if (productDetails?._id) {
            dispatch(getReviews(productDetails._id));
        }
    }, [dispatch, productDetails?._id]);


    const averageReview =
        reviews && reviews.length > 0
            ? reviews.reduce((sum, reviewItem) => sum + reviewItem.reviewValue, 0) /
            reviews.length
            : 0;

    return (

        <Dialog open={open} onOpenChange={handleDialogClose}>
            <DialogContent style={{ width: "90vw", maxWidth: "1100px", }}
                className=" max-h-[90dvh] overflow-y-auto p-4 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">

                {/* Product Image */}
                <div className="w-full aspect-square max-h-75 md:max-h-125 overflow-hidden rounded-lg bg-gray-50">
                    <img
                        src={productDetails?.image}
                        alt={productDetails?.title}
                        className="w-full h-full object-contain"
                    />
                </div>

                {/* Product Details */}
                <div className="min-w-0">

                    <div>
                        <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold">
                            {productDetails?.title}
                        </h1>

                        <p className="text-muted-foreground text-base sm:text-lg lg:text-2xl mb-4 mt-3">
                            {productDetails?.description}
                        </p>
                    </div>

                    {/* Price */}
                    <div className="flex items-center justify-between gap-3">
                        <p
                            className={`text-xl sm:text-2xl lg:text-3xl font-bold text-primary ₹{productDetails?.salePrice > 0 ? "line-through" : ""
                                }`}
                        >
                            ₹{productDetails?.price}
                        </p>

                        {productDetails?.salePrice > 0 && (
                            <p className="text-lg sm:text-xl lg:text-2xl font-bold text-muted-foreground">
                                ₹{productDetails?.salePrice}
                            </p>
                        )}
                    </div>

                    {/* Average Rating */}

                    <div className="flex items-center gap-2 mt-3 flex-wrap">
                        <StarRatingComponent rating={averageReview} />

                        <span className="text-sm text-muted-foreground">
                            ({averageReview.toFixed(2)})
                        </span>
                    </div>

                    {/* Add to Cart */}
                    <div className="mt-5 mb-5">
                        {productDetails?.totalStock === 0 ? (
                            <Button className="w-full opacity-60 cursor-not-allowed">
                                Out of Stock
                            </Button>
                        ) : (
                            <Button
                                className="w-full"
                                onClick={() =>
                                    handleAddToCart(
                                        productDetails?._id,
                                        productDetails?.totalStock
                                    )
                                }
                            >
                                Add to Cart
                            </Button>
                        )}
                    </div>

                    <Separator />

                    {/* Reviews */}
                    <div className="mt-4">
                        <h2 className="text-lg sm:text-xl font-bold mb-4">
                            Reviews
                        </h2>

                        <div className="grid gap-5">
                            {reviews && reviews.length > 0 ? (
                                reviews.map((reviewItem) => (
                                    <div
                                        key={reviewItem._id}
                                        className="flex gap-3"
                                    >
                                        <Avatar className="w-10 h-10 border shrink-0">
                                            <AvatarFallback>
                                                {reviewItem?.userName?.[0]?.toUpperCase() || "U"}
                                            </AvatarFallback>
                                        </Avatar>

                                        <div className="grid gap-1 min-w-0">
                                            <h3 className="font-bold">
                                                {reviewItem?.userName}
                                            </h3>

                                            <StarRatingComponent
                                                rating={reviewItem?.reviewValue}
                                            />

                                            <p className="text-muted-foreground wrap-break-words">
                                                {reviewItem?.reviewMessage}
                                            </p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p>No Reviews</p>
                            )}
                        </div>

                        {/* Write a Review */}
                        <div className="mt-8 flex flex-col gap-3">
                            <h3 className="font-semibold">Write a review</h3>

                            <div className="flex items-center gap-1 flex-nowrap">
                                <StarRatingComponent
                                    rating={rating}
                                    handleRatingChange={handleRatingChange}
                                />
                            </div>

                            <Input
                                name="reviewMsg"
                                value={reviewMsg}
                                onChange={(event) => setReviewMsg(event.target.value)}
                                placeholder="Write a review..."
                            />

                            <Button
                                onClick={handleAddReview}
                                disabled={reviewMsg.trim() === "" || rating === 0}
                                className="w-full"
                            >
                                Submit
                            </Button>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>

    );
}

export default ProductDetailsDialog;