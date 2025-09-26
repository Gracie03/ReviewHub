

import React from "react";
import { FaHeart } from "react-icons/fa";

interface ReviewCardProps {
    name: string;
    rating: number;
    reviewCount: number;
    isFavorite?: boolean;
    className?: string;
    onToggleFavorite?: () => void;
    onViewReviews?: () => void;
}

const CustomCard: React.FC<ReviewCardProps> = ({
    name,
    rating,
    reviewCount,
    isFavorite = false,
    className,
    onToggleFavorite,
    onViewReviews,
}) => {
    const renderStars = () => {
        const fullStars = Math.floor(rating);
        const halfStar = rating % 1 >= 0.5;
        const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

        return (
            <>
                {Array(fullStars)
                    .fill(0)
                    .map((_, i) => (
                        <span key={`full-${i}`} className="text-yellow-500 text-xl sm:text-2xl md:text-3xl">
                            ★
                        </span>
                    ))}
                {halfStar && (
                    <span className="text-yellow-500 text-xl sm:text-2xl md:text-3xl">☆</span>
                )}
                {Array(emptyStars)
                    .fill(0)
                    .map((_, i) => (
                        <span key={`empty-${i}`} className="text-gray-300 text-xl sm:text-2xl md:text-3xl">
                            ★
                        </span>
                    ))}
            </>
        );
    };

    return (
        <div className="relative flex flex-col gap-1 justify-center bg-white items-center rounded-lg shadow w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg p-5 sm:p-6 md:p-8">

            <div className="absolute top-2 right-2">
                <button
                    onClick={onToggleFavorite}
                    className={`${className} cursor-pointer transition-transform hover:scale-110`}
                >
                    <FaHeart
                        size={23}
                        className={isFavorite ? "text-orange-500" : "text-gray-400"}
                    />
                </button>
            </div>

            <p className="font-semibold text-2xl sm:text-3xl md:text-4xl mb-2 text-blue-900 text-center">
                {name}
            </p>

            <div className="flex items-center mb-1">
                {renderStars()}
                <span className="ml-2 text-gray-600 font-medium text-sm sm:text-base md:text-lg">
                    {rating.toFixed(1)}
                </span>
            </div>

            <p className="text-gray-500 text-sm sm:text-base">{reviewCount} reviews</p>

            <div className="mt-3">
                <button
                    onClick={onViewReviews}
                    className="w-full sm:w-[150px] h-[35px] bg-blue-800 text-xs sm:text-sm md:text-base text-white rounded-md cursor-pointer transition-transform duration-300 hover:scale-95"
                >
                    View reviews
                </button>
            </div>

        </div>
    );
};

export default CustomCard;

