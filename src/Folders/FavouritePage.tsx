import { useEffect, useState } from "react";
import CustomCard from "../CustomComponents/CustomCard";
import { useNavigate } from "react-router-dom";





function FavouritePage() {
    const navigate = useNavigate();

    const [favourites, setFavourites] = useState<
        { name: string; rating: number; reviewCount: number }[]
    >([]);

    const handleFavourite = (item: { name: string; rating: number; reviewCount: number }) => {
        const favourites = JSON.parse(localStorage.getItem("favourites") || "[]");

        const exists = favourites.some((fav: any) => fav.name === item.name);

        let updatedFavourites;

        if (exists) {
            updatedFavourites = favourites.filter((fav: any) => fav.name !== item.name);
            console.log("removed..");
        } else {
            updatedFavourites = [...favourites, item];
            console.log("added..");
        }

        localStorage.setItem("favourites", JSON.stringify(updatedFavourites));
    };

    const handleView = (name: string | number) => {
        navigate(`/review/${name}`)
    };


    useEffect(() => {
        const storedFavourites = JSON.parse(localStorage.getItem("favourites") || "[]");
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
                    <p className="text-center text-gray-500">No favourites yet.</p>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 place-items-center">
                        {favourites.map(({ name, reviewCount, rating }, index) => (
                            <CustomCard
                                key={index}
                                name={name}
                                rating={rating}
                                reviewCount={reviewCount}
                                onToggleFavorite={() => handleFavourite({ name, rating, reviewCount })}
                                onViewReviews={() => handleView(name)}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default FavouritePage;
