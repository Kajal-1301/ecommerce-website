
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { CheckCircle } from "lucide-react";

function PaymentSuccessPage() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-[70vh] items-center justify-center p-4">
      <Card className="w-full max-w-md p-10 text-center">
        <CardHeader className="flex flex-col items-center p-0">
          <CheckCircle className="self-center h-16 w-16 text-green-500" />

          <CardTitle className="mt-4 text-3xl">
            Payment Successful!
          </CardTitle>

          <p className="mt-2 text-sm text-muted-foreground">
            Thank you for your purchase. Your order has been placed successfully.
          </p>
        </CardHeader>

        <Button
          className="mt-6 w-full"
          onClick={() => navigate("/shop/account")}
        >
          View Orders
        </Button>
      </Card>
    </div>
  );
}

export default PaymentSuccessPage;
