import { useSelector } from "react-redux";
import { Badge } from "../ui/badge";
import { DialogContent } from "../ui/dialog";
import { Label } from "../ui/label";
import { Separator } from "../ui/separator";

function ShoppingOrderDetailsView({ orderDetails }) {
    const { user } = useSelector((state) => state.auth);

    return (
        <DialogContent className="sm:max-w-150">
            <div className="grid gap-6">
                {/* Order information */}
                <div className="grid gap-2">
                    <div className="mt-6 flex items-center justify-between">
                        <p className="font-medium">Order ID</p>
                        <Label>{orderDetails?._id || "N/A"}</Label>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                        <p className="font-medium">Order Date</p>
                        <Label>
                            {orderDetails?.orderDate
                                ? orderDetails.orderDate.split("T")[0]
                                : "N/A"}
                        </Label>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                        <p className="font-medium">Order Price</p>
                        <Label>₹{orderDetails?.totalAmount ?? 0}</Label>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                        <p className="font-medium">Payment Method</p>
                        <Label>{orderDetails?.paymentMethod || "N/A"}</Label>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                        <p className="font-medium">Payment Status</p>
                        <Label>{orderDetails?.paymentStatus || "N/A"}</Label>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                        <p className="font-medium">Order Status</p>
                        <Badge
                            className={`px-3 py-1 ${orderDetails?.orderStatus === "confirmed"
                                    ? "bg-green-500"
                                    : orderDetails?.orderStatus === "rejected"
                                        ? "bg-red-600"
                                        : "bg-black"
                                }`}
                        >
                            {orderDetails?.orderStatus || "Pending"}
                        </Badge>
                    </div>
                </div>

                <Separator />

                {/* Ordered products */}
                <div className="grid gap-4">
                    <div className="font-medium">Order Details</div>

                    <ul className="grid gap-3">
                        {orderDetails?.cartItems?.length > 0 ? (
                            orderDetails.cartItems.map((item) => (
                                <li
                                    key={item._id}
                                    className="flex flex-wrap items-center justify-between gap-2"
                                >
                                    <span>Title: {item.title}</span>
                                    <span>Quantity: {item.quantity}</span>
                                    <span>Price: ₹{item.price}</span>
                                </li>
                            ))
                        ) : (
                            <li>No products found for this order.</li>
                        )}
                    </ul>
                </div>

                <Separator />

                {/* Shipping information */}
                <div className="grid gap-2">
                    <div className="font-medium">Shipping Info</div>

                    <div className="grid gap-0.5 text-muted-foreground">
                        <span>{user?.userName || "Customer"}</span>
                        <span>{orderDetails?.addressInfo?.address}</span>
                        <span>{orderDetails?.addressInfo?.city}</span>
                        <span>{orderDetails?.addressInfo?.pincode}</span>
                        <span>{orderDetails?.addressInfo?.phone}</span>
                        {orderDetails?.addressInfo?.notes && (
                            <span>{orderDetails.addressInfo.notes}</span>
                        )}
                    </div>
                </div>
            </div>
        </DialogContent>
    );
}

export default ShoppingOrderDetailsView;
