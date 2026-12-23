import { Button } from "../ui/button";
import { Card, CardContent, CardFooter } from "../ui/card";

function AdminProductTile({ product, setFormData, setOpenCreateProductsDialog, setCurrentEditedId, handleDelete }) {

    function handleEdit() {
        setCurrentEditedId(product._id);
        setFormData(product);
        setOpenCreateProductsDialog(true);
    }

    function handleDeleteProduct() {
        handleDelete(product._id);
    }

    return (
        <Card className="mx-auto w-full max-w-sm">
            <img
                src={product.image}
                alt={product.title}
                className="h-70 w-full rounded-t-lg object-cover"
            />

            <CardContent>
                <h2 className="mb-2 mt-2 text-xl font-bold">
                    {product.title}
                </h2>

                <div className="mb-2 flex items-center justify-between">
                    <span className={`text-lg font-semibold text-primary ${product.salePrice > 0 ? "line-through" : ""  }`} >
                        ₹{product.price}
                    </span>

                    {product.salePrice > 0 && (
                        <span className="text-lg font-bold">
                            ₹{product.salePrice}
                        </span>
                    )}
                </div>
            </CardContent>

            <CardFooter className="flex items-center justify-between">
                <Button onClick={handleEdit}>
                    Edit
                </Button>

                <Button onClick={handleDeleteProduct}>
                    Delete
                </Button>
            </CardFooter>
        </Card>
    );
}

export default AdminProductTile;