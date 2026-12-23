import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Dialog } from "../ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Badge } from "../ui/badge";
import {MoveRight} from "lucide-react"

import ShoppingOrderDetailsView from "./OrderDetails";
import { useDispatch, useSelector } from "react-redux";
import { getAllOrdersByUserId, getOrderDetails, resetOrderDetails } from "@/store/shop/order-slice";

function ShoppingOrders() {
    const [openDetailsDialog, setOpenDetailsDialog] = useState(false);

    const dispatch = useDispatch();

    const { user } = useSelector((state) => state.auth);
    const { orderList, orderDetails } = useSelector(
        (state) => state.shopOrder
    );

    function handleFetchOrderDetails(orderId) {
        dispatch(getOrderDetails(orderId));
    }

    // Fetch orders when the user is available

    useEffect(() => {
        if (user?.id) {
            dispatch(getAllOrdersByUserId(user.id));
        }
    }, [dispatch, user?.id]);

    // Open the dialog after order details are fetched

    useEffect(() => {
        if (orderDetails) {
            setOpenDetailsDialog(true);
        }
    }, [orderDetails]);

    function handleDialogChange(open) {
        setOpenDetailsDialog(open);

        if (!open) {
            dispatch(resetOrderDetails());
        }
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Order History</CardTitle>
            </CardHeader>

            <p className="flex items-center gap-1 text-xs text-muted-foreground mb-2 sm:hidden">
                 Swipe to see more <MoveRight size={14}/>
            </p>

            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Order ID</TableHead>
                            <TableHead>Order Date</TableHead>
                            <TableHead>Order Status</TableHead>
                            <TableHead>Order Price</TableHead>
                            <TableHead>
                                <span className="sr-only">Details</span>
                            </TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {orderList && orderList.length > 0 ? (
                            orderList.map((orderItem) => (
                                <TableRow key={orderItem._id}>
                                    <TableCell>{orderItem._id}</TableCell>

                                    <TableCell>
                                        {orderItem?.orderDate
                                            ? orderItem.orderDate.split("T")[0]
                                            : "N/A"}
                                    </TableCell>

                                    <TableCell>
                                        <Badge
                                            className={`px-3 py-1 ${orderItem?.orderStatus === "confirmed"
                                                ? "bg-green-500"
                                                : orderItem?.orderStatus === "rejected"
                                                    ? "bg-red-600"
                                                    : "bg-black"
                                                }`}
                                        >
                                            {orderItem?.orderStatus}
                                        </Badge>
                                    </TableCell>

                                    <TableCell>
                                        ₹{orderItem?.totalAmount}
                                    </TableCell>

                                    <TableCell>
                                        <Button
                                            onClick={() =>
                                                handleFetchOrderDetails(orderItem._id)
                                            }
                                        >
                                            View Details
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center">
                                    No orders found.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>

                {/* One dialog shared by all orders */}

                <Dialog
                    open={openDetailsDialog}
                    onOpenChange={handleDialogChange}
                >
                    <ShoppingOrderDetailsView orderDetails={orderDetails} />
                </Dialog>
            </CardContent>
        </Card>
    );
}

export default ShoppingOrders;
