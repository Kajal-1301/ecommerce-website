import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { capturePayment } from "@/store/shop/order-slice";
import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "@/components/ui/toast";

function PaypalReturnPage() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const [isProcessing, setIsProcessing] = useState(true);
  const hasCaptured = useRef(false);

  const paypalOrderId = new URLSearchParams(location.search).get("token");

  useEffect(() => {
    if (hasCaptured.current) return;
    hasCaptured.current = true;

    async function handlePaymentCapture() {
      try {
        const orderId = JSON.parse(sessionStorage.getItem("currentOrderId"));

        if (!paypalOrderId || !orderId) {
          toast.add({ title: "Payment information is missing.", type: "error" });
          return;
        }

        const data = await dispatch(
          capturePayment({ paypalOrderId, orderId })
        ).unwrap();

        if (data?.success) {
          sessionStorage.removeItem("currentOrderId");
          navigate("/shop/payment-success", { replace: true });
        } else {
          toast.add({ title: "Payment could not be completed.", type: "error" });
        }
      } catch (error) {
        console.log("Payment capture error:", error);
        toast.add({
          title: "Something went wrong while processing payment.",
          type: "error",
        });
      } finally {
        setIsProcessing(false);
      }
    }

    handlePaymentCapture();
  }, [paypalOrderId, dispatch, navigate]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {isProcessing
            ? "Processing Payment... Please wait!"
            : "Payment processing finished."}
        </CardTitle>
      </CardHeader>
    </Card>
  );
}

export default PaypalReturnPage;