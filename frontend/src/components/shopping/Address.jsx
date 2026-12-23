import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { toast } from "@/components/ui/toast";

import {
    addNewAddress,
    deleteAddress,
    editAddress,
    fetchAllAddresses,
} from "@/store/shop/address-slice";

import AddressCard from "./AddressCard";

const initialAddressFormData = {
    address: "",
    city: "",
    phone: "",
    pincode: "",
    notes: "",
};

function Address({ setCurrentSelectedAddress, selectedId }) {
    const [formData, setFormData] = useState(initialAddressFormData);
    const [currentEditedId, setCurrentEditedId] = useState(null);

    const dispatch = useDispatch();

    const { user } = useSelector((state) => state.auth);
    const { addressList = [] } = useSelector(
        (state) => state.shopAddress
    );


    // Handle changes in all form fields

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    }

    // Check whether all fields are filled

    function isFormValid() {
        return Object.values(formData).every(
            (value) => value.trim() !== ""
        );
    }

    // Add or update an address

    function handleManageAddress(event) {
        event.preventDefault();

        if (addressList.length >= 3 && currentEditedId === null) {
            toast.add({
                title: "You can add max 3 addresses",
                type: "error",
            });
            return;
        }

        if (currentEditedId !== null) {
            dispatch(
                editAddress({
                    userId: user?.id,
                    addressId: currentEditedId,
                    formData,
                })
            ).then((data) => {
                if (data?.payload?.success) {
                    dispatch(fetchAllAddresses(user?.id));
                    setCurrentEditedId(null);
                    setFormData({ ...initialAddressFormData });

                    toast.add({
                        title: "Address updated successfully",
                        type : "success"
                    });
                }
            });
        } else {
            dispatch(
                addNewAddress({
                    ...formData,
                    userId: user?.id,
                })
            ).then((data) => {
                if (data?.payload?.success) {
                    dispatch(fetchAllAddresses(user?.id));
                    setFormData({ ...initialAddressFormData });

                    toast.add({
                        title: "Address added successfully",
                        type : "success"
                    });
                }
            });
        }
    }

    // Delete an address

    function handleDeleteAddress(currentAddress) {
        dispatch(
            deleteAddress({
                userId: user?.id,
                addressId: currentAddress._id,
            })
        ).then((data) => {
            if (data?.payload?.success) {
                dispatch(fetchAllAddresses(user?.id));

                toast.add({
                    title: "Address deleted successfully",
                    type : "success"
                });
            }
        });
    }

    // Fill the form with the selected address

    function handleEditAddress(currentAddress) {
        setCurrentEditedId(currentAddress._id);

        setFormData({
            address: currentAddress.address || "",
            city: currentAddress.city || "",
            phone: currentAddress.phone || "",
            pincode: currentAddress.pincode || "",
            notes: currentAddress.notes || "",
        });
    }

    // Fetch addresses when the user is available

    useEffect(() => {
        if (user?.id) {
            dispatch(fetchAllAddresses(user.id));
        }
    }, [dispatch, user?.id]);

    return (
        <Card>
            {/* Display saved addresses */}

            <div className="mb-5 grid grid-cols-1 gap-2 p-3 sm:grid-cols-2">
                {addressList.map((singleAddressItem) => (
                    <AddressCard
                        key={singleAddressItem._id}
                        selectedId={selectedId}
                        handleDeleteAddress={handleDeleteAddress}
                        addressInfo={singleAddressItem}
                        handleEditAddress={handleEditAddress}
                        setCurrentSelectedAddress={setCurrentSelectedAddress}
                    />
                ))}
            </div>

            {/* Address form */}

            <CardHeader>
                <CardTitle>
                    {currentEditedId !== null
                        ? "Edit Address"
                        : "Add New Address"}
                </CardTitle>
            </CardHeader>

            <CardContent>
                <form onSubmit={handleManageAddress} className="space-y-4">

                    {/* Address */}

                    <div className="grid gap-1.5">
                        <Label htmlFor="address">Address</Label>
                        <Input
                            id="address"
                            name="address"
                            placeholder="Enter your full address"
                            value={formData.address}
                            onChange={handleChange}
                        />
                    </div>

                    {/* City */}

                    <div className="grid gap-1.5">
                        <Label htmlFor="city">City</Label>
                        <Input
                            id="city"
                            name="city"
                            placeholder="Enter your city"
                            value={formData.city}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Phone */}

                    <div className="grid gap-1.5">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            placeholder="Enter your phone number"
                            value={formData.phone}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Pincode */}

                    <div className="grid gap-1.5">
                        <Label htmlFor="pincode">Pincode</Label>
                        <Input
                            id="pincode"
                            name="pincode"
                            placeholder="Enter your pincode"
                            value={formData.pincode}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Notes */}

                    <div className="grid gap-1.5">
                        <Label htmlFor="notes">Additional Notes</Label>
                        <Textarea
                            id="notes"
                            name="notes"
                            placeholder="Landmark or delivery instructions"
                            value={formData.notes}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Submit button */}

                    <Button
                        type="submit"
                        className="w-full"
                        disabled={!isFormValid()}
                    >
                        {currentEditedId !== null ? "Update Address" : "Add Address"}
                    </Button>

                    {/* Cancel editing */}

                    {currentEditedId !== null && (
                        <Button
                            type="button"
                            variant="outline"
                            className="w-full"
                            onClick={() => {
                                setCurrentEditedId(null);
                                setFormData({ ...initialAddressFormData });
                            }}
                        >
                            Cancel
                        </Button>
                    )}
                </form>
            </CardContent>
        </Card>
    );
}

export default Address;
