import { useState, useReducer, useCallback, useMemo } from "react";
import useFetchPhotos from "../hooks/useFetchPhotos";
import { favouriteReducer } from "../reducer/favouriteReducer";
import PhotoCard from "./photoCard";

export default function Gallery() {

  const { photos, loading, error } = useFetchPhotos();

  const [search, setSearch] = useState("");

  const [favourites, dispatch] = useReducer(
    favouriteReducer,
    JSON.parse(localStorage.getItem("favourites")) || []
  );

  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
  }, []);

  const filteredPhotos = useMemo(() => {
    return photos.filter(photo =>
      photo.author.toLowerCase().includes(search.toLowerCase())
    );
  }, [photos, search]);

  const toggleFav = (id) => {
    dispatch({ type: "TOGGLE_FAV", payload: id });
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="p-6">

      <input
        type="text"
        placeholder="Search by author"
        className="border p-2 w-full mb-6"
        value={search}
        onChange={handleSearch}
      />

      <div className="grid gap-6
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-4">

        {filteredPhotos.map(photo => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            toggleFav={toggleFav}
            isFav={favourites.includes(photo.id)}
          />
        ))}

      </div>

    </div>
  );
}
