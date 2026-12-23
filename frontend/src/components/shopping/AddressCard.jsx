import { Button } from "../ui/button";
import { Card, CardContent, CardFooter } from "../ui/card";
import { Label } from "../ui/label";

function AddressCard({
    addressInfo,
    handleDeleteAddress,
    handleEditAddress,
    setCurrentSelectedAddress,
    selectedId,
}) {
    const isSelected = selectedId?._id === addressInfo?._id;

    return (
        <Card
            onClick={
                setCurrentSelectedAddress
                    ? () => setCurrentSelectedAddress(addressInfo)
                    : undefined
            }
            className={`cursor-pointer ${isSelected
                    ? "border-red-900 border-4"
                    : "border-black"
                }`}
        >
            <CardContent className="grid gap-4 p-4">
                <Label>Address: {addressInfo?.address}</Label>
                <Label>City: {addressInfo?.city}</Label>
                <Label>Pincode: {addressInfo?.pincode}</Label>
                <Label>Phone: {addressInfo?.phone}</Label>
                <Label>Notes: {addressInfo?.notes}</Label>
            </CardContent>

            <CardFooter className="flex justify-between p-3">
                <Button
                    type="button"
                    onClick={(event) => {
                        event.stopPropagation();
                        handleEditAddress(addressInfo);
                    }}
                >
                    Edit
                </Button>

                <Button
                    type="button"
                    variant="destructive"
                    onClick={(event) => {
                        event.stopPropagation();
                        handleDeleteAddress(addressInfo);
                    }}
                >
                    Delete
                </Button>
            </CardFooter>
        </Card>
    );
}

export default AddressCard;
