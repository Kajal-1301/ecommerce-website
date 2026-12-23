
import Address from "@/components/shopping/Address";
import img from "../../assets/account.jpg";
import { useDispatch, useSelector } from "react-redux";
import UserCartItemsContent from "@/components/shopping/CartItemsContent";
import { Button } from "@/components/ui/button";
import { createNewOrder } from "@/store/shop/order-slice";
import { toast } from "@/components/ui/toast";
import { useEffect, useState } from "react";

function ShoppingCheckout() {
  const { cartItems } = useSelector((state) => state.shopCart);
  const { user } = useSelector((state) => state.auth);
  const { approvalURL } = useSelector((state) => state.shopOrder);

  const [currentSelectedAddress, setCurrentSelectedAddress] = useState(null);
  const [isPaymentStart, setIsPaymentStart] = useState(false);

  const dispatch = useDispatch();

  const totalCartAmount =
    cartItems?.items?.length > 0
      ? cartItems.items.reduce(
        (sum, currentItem) =>
          sum +
          (currentItem?.salePrice > 0
            ? currentItem.salePrice
            : currentItem.price) *
          currentItem.quantity,
        0
      )
      : 0;

  function handleInitiatePaypalPayment() {
    if (!cartItems?.items?.length) {
      toast.add({
        title: "Your cart is empty. Please add items to proceed.",
        type: "error",
      });
      return;
    }

    if (!currentSelectedAddress) {
      toast.add({
        title: "Please select an address to proceed.",
        type: "error",
      });
      return;
    }

    const orderData = {
      userId: user?.id,
      cartId: cartItems?._id,

      cartItems: cartItems.items.map((singleCartItem) => ({
        productId: singleCartItem.productId,
        title: singleCartItem.title,
        image: singleCartItem.image,
        price:
          singleCartItem.salePrice > 0
            ? singleCartItem.salePrice
            : singleCartItem.price,
        quantity: singleCartItem.quantity,
      })),

      addressInfo: {
        addressId: currentSelectedAddress._id,
        address: currentSelectedAddress.address,
        city: currentSelectedAddress.city,
        pincode: currentSelectedAddress.pincode,
        phone: currentSelectedAddress.phone,
        notes: currentSelectedAddress.notes,
      },

      orderStatus: "pending",
      paymentMethod: "paypal",
      paymentStatus: "pending",
      totalAmount: totalCartAmount,
    };

    setIsPaymentStart(true);

    dispatch(createNewOrder(orderData))
      .unwrap()
      .then((data) => {
        if (data?.success && data?.approvalURL) {
          sessionStorage.setItem(                  // Store MongoDB order ID before redirecting to PayPal
            "currentOrderId",
            JSON.stringify(data.orderId)
          );
          
          window.location.href = data.approvalURL;
        } else {
          setIsPaymentStart(false);

          toast.add({
            title: "Unable to initiate PayPal payment.",
            type: "error",
          });
        }
      })
      .catch((error) => {
        console.log(error);
        setIsPaymentStart(false);

        toast.add({
          title: "Something went wrong while creating your order.",
          type: "error",
        });
      });
  }

  return (
    <div className="flex flex-col">
      <div className="relative h-75 w-full overflow-hidden">
        <img
          src={img}
          alt="Account banner"
          className="h-full w-full object-cover object-center"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5 p-5">
        <Address
          selectedId={currentSelectedAddress}
          setCurrentSelectedAddress={setCurrentSelectedAddress}
        />

        <div className="flex flex-col gap-4">
          {cartItems?.items?.length > 0 &&
            cartItems.items.map((item) => (
              <UserCartItemsContent
                cartItem={item}
                key={item.productId}
              />
            ))}

          <div className="mt-8 space-y-4">
            <div className="flex justify-between">
              <span className="font-bold">Total</span>
              <span className="font-bold">
                ₹{totalCartAmount.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="mt-4 w-full">
            <Button
              onClick={handleInitiatePaypalPayment}
              className="w-full"
              disabled={isPaymentStart}
            >
              {isPaymentStart
                ? "Processing PayPal Payment..."
                : "Checkout with PayPal"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShoppingCheckout;
