import { FaStar } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { sampleData } from "../data";
import Empty from "../assets/images/Empty.png";




function ReviewPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const getCompanyData = (companyId: string | undefined) => {
        if (!companyId) return null;
        return sampleData.find((company) => company.name === companyId) || null;
    };

    const company = getCompanyData(id);

    if (!company) {
        return (
            <div className="h-screen w-full flex justify-center items-center mt-14">
                <div className="flex flex-col justify-center items-center">
                    <div className="w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] overflow-hidden">
                        <img
                            src={Empty}
                            alt="empty"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <p className="italic text-red-500 text-center font-bold mt-4 px-4">
                        {id} Not found...
                    </p>
                    <div className="mt-3">
                        <button
                            className='w-[150px] h-[45px] bg-blue-800 text-[14px] text-white rounded-md cursor-pointer'
                            onClick={() => navigate('/')}
                        >
                            Back home
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-6">

            <div className="text-center mb-6">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1 text-blue-800">
                    Reviews
                </h1>
            </div>

            <div className="bg-gray-50 p-4 sm:p-6 rounded-lg shadow-md mb-10 text-center sm:text-left">
                <p className="text-lg sm:text-xl md:text-2xl font-semibold">{company.name}</p>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-start items-center mt-3 gap-2">
                    <div className="flex">
                        {Array.from({ length: 5 }, (_, i) => (
                            <FaStar
                                key={i}
                                size={20}
                                className={i < Math.floor(company.rating) ? "text-yellow-500" : "text-gray-300"}
                            />
                        ))}
                    </div>
                    <span className="text-gray-600 text-sm sm:text-base">
                        {company.rating} / 5 ({company.reviewCount} reviews)
                    </span>
                </div>
            </div>

            <div className="space-y-4">
                {company.reviews.map((review, index) => (
                    <div
                        key={index}
                        className="p-4 sm:p-6 rounded-lg shadow-sm bg-white hover:shadow-md transition"
                    >
                        <p className="font-semibold text-sm sm:text-base md:text-lg">{review.name}</p>
                        <p className="text-gray-600 text-xs sm:text-sm md:text-base mt-1">{review.review}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ReviewPage;
