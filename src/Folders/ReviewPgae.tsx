import { FaStar } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getCompanyReviews } from "../api";
import CustomLoader from "../CustomComponents/CustomLoader";
import Empty from '../assets/images/Empty.png'



function ReviewPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    interface Review {
        review_id: string;
        review_text: string;
        review_rating: number;
        consumer_name: string;
    }

    interface ApiResponse {
        reviews: Review[];
    }

    const [isFetching, setIsFetching] = useState<boolean>(false);
    const [reviews, setReviews] = useState<Review[]>([]);
    const [companyName, setCompanyName] = useState<string>("");

    const handleReview = async () => {
        if (!id) return;
        setIsFetching(true);
        const res = await getCompanyReviews(id);
        if (res?.status === "OK") {
            setReviews(res?.data?.reviews || []);
            setCompanyName(id);
        }
        setIsFetching(false);
    };

    useEffect(() => {
        handleReview();
    }, [id]);

    if (isFetching) {
        return <CustomLoader />;
    }

    return (
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-6">

            <div className="text-center mb-6">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1 text-blue-800">
                    Reviews on <span className="underline text-[32px] italic text-orange-800"> {companyName}</span>
                </h1>
            </div>

            <div className="space-y-4">
                {reviews.length > 0 ? (
                    reviews.map((review) => (
                        <div
                            key={review.review_id}
                            className="p-4 sm:p-6 rounded-lg shadow-sm bg-white hover:shadow-md transition"
                        >

                            <div className="flex mb-2">
                                {Array.from({ length: 5 }, (_, i) => (
                                    <FaStar
                                        key={i}
                                        size={18}
                                        className={
                                            i < review.review_rating
                                                ? "text-yellow-500"
                                                : "text-gray-300"
                                        }
                                    />
                                ))}
                            </div>

                            <p className="font-semibold text-sm sm:text-base md:text-lg">
                                {review.consumer_name}
                            </p>

                            <p className="text-gray-600 text-xs sm:text-sm md:text-base mt-1">
                                {review.review_text}
                            </p>
                        </div>
                    ))
                ) : (
                    <div className="h-[500px] w-full flex justify-center items-center mt-40 ">
                        <div className="flex flex-col justify-center items-center">
                            <div className="w-[400px] h-[400px] overflow-hidden">
                                <img
                                    src={Empty}
                                    alt="empty"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <p className="italic text-red-700">Oops,No review for this company...</p>
                            <div className="mt-3">
                                <button
                                    className='w-[150px] h-[45px] bg-blue-800 text-[14px] text-white rounded-md cursor-pointer'
                                    onClick={() => navigate('/')}
                                >Back home </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div >
    );
}

export default ReviewPage;
