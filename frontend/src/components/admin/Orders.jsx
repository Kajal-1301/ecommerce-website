import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Dialog, DialogContent } from "../ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Badge } from "../ui/badge"; 
import {MoveRight} from "lucide-react"

import { useDispatch, useSelector } from "react-redux";

import AdminOrderDetailsView from "./OrderDetails";
import { getAllOrdersForAdmin, getOrderDetailsForAdmin, resetOrderDetails } from "@/store/admin/orders-slice";

function AdminOrdersView() {
    const [openDetailsDialog, setOpenDetailsDialog] = useState(false);

    const dispatch = useDispatch();

    const { orderList, orderDetails } = useSelector(
        (state) => state.adminOrder
    );

    function handleFetchOrderDetails(getId) {
        dispatch(getOrderDetailsForAdmin(getId));
    }

    useEffect(() => {
        dispatch(getAllOrdersForAdmin());
    }, [dispatch]);

    useEffect(() => {
        if (orderDetails !== null && orderDetails !== undefined) {
            setOpenDetailsDialog(true);
        }
    }, [orderDetails]);

    return (

        <Card className="w-full min-w-0">
            <CardHeader>
                <CardTitle>All Orders</CardTitle>
            </CardHeader>

            <p className="flex items-center gap-1 text-xs text-muted-foreground mb-2 sm:hidden">
                 Swipe to see more <MoveRight size={14} />
            </p>

            <CardContent className="w-full min-w-0">
                <div className="w-full overflow-x-auto">
                    <Table className="min-w-187.5">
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
                                        <TableCell className="whitespace-nowrap">
                                            {orderItem._id}
                                        </TableCell>

                                        <TableCell className="whitespace-nowrap">
                                            {orderItem.orderDate
                                                ? orderItem.orderDate.split("T")[0]
                                                : "N/A"}
                                        </TableCell>

                                        <TableCell>
                                            <Badge
                                                className={`py-1 px-3 ${orderItem.orderStatus === "confirmed"
                                                    ? "bg-green-500"
                                                    : orderItem.orderStatus === "rejected"
                                                        ? "bg-red-600"
                                                        : "bg-black"
                                                    }`}
                                            >
                                                {orderItem.orderStatus}
                                            </Badge>
                                        </TableCell>

                                        <TableCell className="whitespace-nowrap">
                                            ₹{orderItem.totalAmount}
                                        </TableCell>

                                        <TableCell>
                                            <Button
                                                onClick={() =>
                                                    handleFetchOrderDetails(orderItem._id)
                                                }
                                                className="whitespace-nowrap"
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
                </div>

                <Dialog
                    open={openDetailsDialog}
                    onOpenChange={(open) => {
                        setOpenDetailsDialog(open);

                        if (!open) {
                            dispatch(resetOrderDetails());
                        }
                    }}
                >
                    <DialogContent>
                        {orderDetails && (
                            <AdminOrderDetailsView orderDetails={orderDetails} />
                        )}
                    </DialogContent>
                </Dialog>
            </CardContent>
        </Card>

    );
}

export default AdminOrdersView;
