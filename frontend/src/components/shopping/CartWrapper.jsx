import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { SheetContent, SheetHeader, SheetTitle } from "../ui/sheet";
import UserCartItemsContent from "./CartItemsContent";

function UserCartWrapper({ cartItems, setOpenCartSheet }) {
    const navigate = useNavigate();

    const totalCartAmount = (cartItems || []).reduce(
        (sum, currentItem) => {
            const price =
                currentItem.salePrice > 0
                    ? currentItem.salePrice
                    : currentItem.price;

            return sum + price * currentItem.quantity;
        },
        0
    );

    return (
        <SheetContent className="sm:max-w-md p-4">
            <SheetHeader>
                <SheetTitle>Your Cart</SheetTitle>
            </SheetHeader>

            <div className="mt-8 space-y-4">
                {cartItems && cartItems.length > 0 ? (
                    cartItems.map((item) => (
                        <UserCartItemsContent
                            key={item.productId}
                            cartItem={item}
                        />
                    ))
                ) : (
                    <p className="text-center text-sm text-gray-500">
                        Your cart is empty.
                    </p>
                )}
            </div>

            <div className="mt-8 space-y-4">
                <div className="flex justify-between">
                    <span className="font-bold">Total</span>
                    <span className="font-bold">
                        ₹{totalCartAmount.toFixed(2)}
                    </span>
                </div>
            </div>

            <Button
                disabled={!cartItems || cartItems.length === 0}
                onClick={() => {
                    navigate("/shop/checkout");
                    setOpenCartSheet(false);
                }}
                className="w-full mt-6"
            >
                Checkout
            </Button>
        </SheetContent>
    );
}

export default UserCartWrapper;
