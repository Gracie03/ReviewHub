import { useEffect, useState } from "react";
import CustomCard from "../CustomComponents/CustomCard";
import { useNavigate } from "react-router-dom";
import Empty from '../assets/images/Empty.png'



type Favourite = {
    name: string;
    rating: number;
    review_count: number;
    domain: string;
};

function FavouritePage() {
    const navigate = useNavigate();

    const [favourites, setFavourites] = useState<Favourite[]>([]);

    const handleFavourite = (item: Favourite) => {
        const favourites: Favourite[] = JSON.parse(localStorage.getItem("favourites") || "[]");

        const exists = favourites.some((fav: Favourite) => fav.name === item.name);

        let updatedFavourites: Favourite[];

        if (exists) {
            updatedFavourites = favourites.filter((fav: Favourite) => fav.name !== item.name);
            console.log("removed..");
        } else {
            updatedFavourites = [...favourites, item];
            console.log("added..");
        }

        localStorage.setItem("favourites", JSON.stringify(updatedFavourites));
    };

    const handleView = (name: string) => {
        navigate(`/review/${name}`);
    };

    useEffect(() => {
        const storedFavourites: Favourite[] = JSON.parse(localStorage.getItem("favourites") || "[]");
        setFavourites(storedFavourites);
    }, []);

    return (
        <div className="mt-16 px-4 sm:px-6 md:px-10">
            <div className="text-center mb-10">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1 text-blue-800">
                    My Favourites
                </h1>
                <p className="text-gray-600 text-sm sm:text-base">
                    Here are the companies you’ve marked as favourite..
                </p>
            </div>

            <div className="mt-12">
                {favourites.length === 0 ? (
                    <div className="h-[500px] w-full flex justify-center items-center  ">
                        <div className="flex flex-col justify-center items-center">
                            <div className="w-[400px] h-[400px] overflow-hidden">
                                <img
                                    src={Empty}
                                    alt="empty"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <p className="italic text-red-700">Oops,No favourites yet...</p>
                            <div className="mt-3">
                                <button
                                    className='w-[150px] h-[45px] bg-blue-800 text-[14px] text-white rounded-md cursor-pointer'
                                    onClick={() => navigate('/')}
                                >Back home </button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 place-items-center">
                        {favourites.map(({ name, review_count, rating, domain }, index) => (
                            <CustomCard
                                key={index}
                                name={name}
                                rating={rating}
                                reviewCount={review_count}
                                onToggleFavorite={() => handleFavourite({ name, rating, review_count, domain })}
                                onViewReviews={() => handleView(domain)}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default FavouritePage;
