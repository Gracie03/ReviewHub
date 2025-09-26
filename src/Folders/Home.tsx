import { FaHeart, FaSearch } from "react-icons/fa";
import CustomCard from "../CustomComponents/CustomCard";
import { useState } from "react";
import Empty from "../assets/images/Empty.png";
import { useNavigate } from "react-router-dom";
import { searchCompanies } from "../api";
import CustomLoader from "../CustomComponents/CustomLoader";

function Home() {

    interface Company {
        name: string;
        rating: number;
        review_count: number;
        domain: string;
    }

    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [isFetching, setIsFetching] = useState<boolean>(false);
    const [data, setdata] = useState<Company[]>([]);

    const handleSearch = async () => {
        setIsFetching(true);
        const res = await searchCompanies(search);
        if (res?.status == 'OK') {
            setdata(res?.data?.companies);
            setIsFetching(false);
            setSearch('')
        } else {
            setIsFetching(false);
            return;
        }
    };

    const handleFavourite = (item: Company) => {
        const favourites: Company[] = JSON.parse(
            localStorage.getItem("favourites") || "[]"
        );

        const exists = favourites.some((fav: Company) => fav.domain === item.domain);

        let updatedFavourites: Company[];

        if (exists) {
            updatedFavourites = favourites.filter(
                (fav: Company) => fav.domain !== item.domain
            );
        } else {
            updatedFavourites = [...favourites, item];
        }

        localStorage.setItem("favourites", JSON.stringify(updatedFavourites));
    };


    const handleView = (name: string | number) => {
        navigate(`/review/${name}`)
    };


    if (isFetching) {
        return (
            <CustomLoader />
        )
    }


    return (
        <>
            <div>
                <div className="min-h-[450px] flex flex-col justify-center items-center 
                    bg-gradient-to-b from-blue-200 to-blue-500 rounded-b-lg p-4 relative">

                    <div className="absolute top-2 right-3">
                        <button className="flex items-center justify-center gap-2 bg-gradient-to-r from-orange-400 to-orange-600 text-white h-[45px] px-5 sm:w-[150px] rounded-full shadow-md hover:scale-105 hover:shadow-xl transition-transform duration-300"
                            onClick={() => navigate('/favourites')}
                        >
                            <FaHeart className="text-white" />
                            <span className="hidden sm:inline">Favourite</span>
                        </button>
                    </div>

                    <div className="flex flex-col items-center text-center px-2">
                        <h2 className="text-4xl sm:text-6xl lg:text-[5rem] font-extrabold text-white tracking-tight transition-all duration-500 ease-in-out">
                            Review
                            <span className="text-blue-800 italic ml-2 transform hover:scale-110 transition-transform duration-500 ease-in-out">
                                Hub
                            </span>
                        </h2>
                        <p className="italic text-white text-base sm:text-lg lg:text-xl">
                            Your one stop for company reviews...
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-3 mt-10 w-full max-w-lg px-4">
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search companies e.g. facebook,.."
                            className="px-4 py-2 shadow bg-white h-[50px] rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-300"
                        />
                        <button
                            className="w-[50px] sm:w-[60px] h-[50px] cursor-pointer bg-blue-800 rounded-lg flex items-center justify-center hover:bg-white transition group"
                            onClick={handleSearch}
                        // disabled
                        >
                            <FaSearch
                                size={20}
                                className="text-white group-hover:text-blue-900 transition"
                            />
                        </button>
                    </div>
                </div>
            </div>
            {data?.length > 0 ? (
                <div className="mt-10 w-full px-4 sm:px-10">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 place-items-center gap-6 sm:gap-10 mb-10">
                        {data.map(({ name, rating, review_count, domain }, index) => (
                            <CustomCard
                                key={index}
                                name={name}
                                rating={rating}
                                reviewCount={review_count}
                                onToggleFavorite={() => handleFavourite({ name, rating, review_count,domain })}
                                onViewReviews={() => handleView(domain)}
                            />
                        ))}
                    </div>
                </div>
            ) : (
                <div className="h-[400px] w-full flex justify-center items-center mt-14">
                    <div className="flex flex-col justify-center items-center">
                        <div className="w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] overflow-hidden">
                            <img
                                src={Empty}
                                alt="empty"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <p className="italic text-gray-700 text-center mt-4 px-4">
                            Search for company to get company review details...
                        </p>
                    </div>
                </div>
            )}
        </>
    );
}

export default Home;
