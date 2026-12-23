import { useState } from "react";
import { DialogContent } from "../ui/dialog";
import { Label } from "../ui/label";
import { Separator } from "../ui/separator";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { useDispatch, useSelector } from "react-redux";
import {
    getAllOrdersForAdmin,
    getOrderDetailsForAdmin,
    updateOrderStatus,
} from "@/store/admin/orders-slice";

import { toast } from "@/components/ui/toast";

const initialFormData = {
    status: "",
};

function AdminOrderDetailsView({ orderDetails }) {
    const [formData, setFormData] = useState(initialFormData);
    const [isUpdating, setIsUpdating] = useState(false);

    const { user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();

    function handleUpdateStatus(event) {
        event.preventDefault();

        const { status } = formData;

        if (!status) {
            toast.add({
                title: "Please select an order status",
                type: "error"
            });
            return;
        }

        if (!orderDetails?._id) {
            toast.add({
                title: "Order details are not available",
                type: "error"
            });
            return;
        }

        setIsUpdating(true);

        dispatch(
            updateOrderStatus({
                id: orderDetails._id,
                orderStatus: status,
            })
        )
            .then((data) => {
                if (data?.payload?.success) {
                    dispatch(getOrderDetailsForAdmin(orderDetails._id));
                    dispatch(getAllOrdersForAdmin());

                    setFormData(initialFormData);

                    toast.add({
                        title:
                            data.payload.message ||
                            "Order status updated successfully",
                        type: "success"
                    });
                } else {
                    toast.add({
                        title:
                            data?.payload?.message ||
                            "Failed to update order status",
                        type: "error"
                    });
                }
            })
            .catch(() => {
                toast.add({
                    title: "Something went wrong while updating the order",
                    type: "error"
                });
            })
            .finally(() => {
                setIsUpdating(false);
            });
    }

    return (
        <DialogContent className="sm:max-w-150 max-h-[90vh] overflow-y-auto">
            <div className="grid gap-6">
                {/* Order Information */}
                <div className="grid gap-2">
                    <div className="flex mt-6 items-center justify-between gap-4">
                        <p className="font-medium">Order ID</p>
                        <Label className="break-all text-right">
                            {orderDetails?._id || "N/A"}
                        </Label>
                    </div>

                    <div className="flex mt-2 items-center justify-between gap-4">
                        <p className="font-medium">Order Date</p>
                        <Label>
                            {orderDetails?.orderDate
                                ? orderDetails.orderDate.split("T")[0]
                                : "N/A"}
                        </Label>
                    </div>

                    <div className="flex mt-2 items-center justify-between gap-4">
                        <p className="font-medium">Order Price</p>
                        <Label>₹{orderDetails?.totalAmount ?? 0}</Label>
                    </div>

                    <div className="flex mt-2 items-center justify-between gap-4">
                        <p className="font-medium">Payment Method</p>
                        <Label>{orderDetails?.paymentMethod || "N/A"}</Label>
                    </div>

                    <div className="flex mt-2 items-center justify-between gap-4">
                        <p className="font-medium">Payment Status</p>
                        <Label>{orderDetails?.paymentStatus || "N/A"}</Label>
                    </div>

                    <div className="flex mt-2 items-center justify-between gap-4">
                        <p className="font-medium">Order Status</p>

                        <Badge
                            className={`py-1 px-3 ${orderDetails?.orderStatus === "confirmed" ||
                                orderDetails?.orderStatus === "delivered"
                                ? "bg-green-500"
                                : orderDetails?.orderStatus === "rejected"
                                    ? "bg-red-600"
                                    : "bg-black"
                                }`}
                        >
                            {orderDetails?.orderStatus || "N/A"}
                        </Badge>
                    </div>
                </div>

                <Separator />

                {/* Order Items */}
                <div className="grid gap-4">
                    <div className="font-medium">Order Details</div>

                    <ul className="grid gap-3">
                        {orderDetails?.cartItems?.length > 0 ? (
                            orderDetails.cartItems.map((item, index) => (
                                <li
                                    key={item._id || item.productId || index}
                                    className="flex flex-wrap items-center justify-between gap-3"
                                >
                                    <span>Title: {item.title || "N/A"}</span>
                                    <span>Quantity: {item.quantity ?? 0}</span>
                                    <span>Price: ₹{item.price ?? 0}</span>
                                </li>
                            ))
                        ) : (
                            <li className="text-sm text-muted-foreground">
                                No items found for this order.
                            </li>
                        )}
                    </ul>
                </div>

                <Separator />

                {/* Shipping Information */}
                <div className="grid gap-4">
                    <div className="font-medium">Shipping Info</div>

                    <div className="grid gap-1 text-muted-foreground">
                        <span>{user?.userName || user?.email || "N/A"}</span>
                        <span>{orderDetails?.addressInfo?.address || "N/A"}</span>
                        <span>{orderDetails?.addressInfo?.city || "N/A"}</span>
                        <span>{orderDetails?.addressInfo?.pincode || "N/A"}</span>
                        <span>{orderDetails?.addressInfo?.phone || "N/A"}</span>

                        {orderDetails?.addressInfo?.notes && (
                            <span>{orderDetails.addressInfo.notes}</span>
                        )}
                    </div>
                </div>

                <Separator />

                {/* Update Order Status */}
                <div className="grid gap-4">
                    <h3 className="font-medium">Update Order Status</h3>

                    <form onSubmit={handleUpdateStatus} className="grid gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="status">Order Status</Label>

                            <select
                                id="status"
                                name="status"
                                value={formData.status}
                                onChange={(event) =>
                                    setFormData({
                                        ...formData,
                                        status: event.target.value,
                                    })
                                }
                                className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                                required
                            >
                                <option value="" disabled>
                                    Select order status
                                </option>

                                <option value="pending">Pending</option>
                                <option value="inProcess">In Process</option>
                                <option value="inShipping">In Shipping</option>
                                <option value="delivered">Delivered</option>
                                <option value="rejected">Rejected</option>
                            </select>
                        </div>

                        <Button type="submit" disabled={isUpdating}>
                            {isUpdating ? "Updating..." : "Update Order Status"}
                        </Button>
                    </form>
                </div>
            </div>
        </DialogContent>
    );
}

export default AdminOrderDetailsView;
