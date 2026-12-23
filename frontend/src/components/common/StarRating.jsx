
import { StarIcon } from "lucide-react";
import { Button } from "../ui/button";

function StarRatingComponent({ rating = 0, handleRatingChange }) {
    return (
        <div className="flex items-center gap-1 flex-nowrap">
            {[1, 2, 3, 4, 5].map((star) => (
                <Button
                    key={star}
                    type="button"
                    variant="outline"
                    size="icon"
                    className={`shrink-0 rounded-full ${
                        star <= rating
                            ? "text-yellow-500"
                            : "text-black"
                    }`}
                    onClick={
                        handleRatingChange
                            ? () => handleRatingChange(star)
                            : undefined
                    }
                    aria-label={`Rate ${star} out of 5 stars`}
                >
                    <StarIcon
                        className={`w-5 h-5 ${
                            star <= rating
                                ? "fill-yellow-500"
                                : "fill-transparent"
                        }`}
                    />
                </Button>
            ))}
        </div>
    );
}

export default StarRatingComponent;
