
export default function PhotoCard({ photo, favourites, dispatch }) {
  const isFav = favourites.some((p) => p.id === photo.id);

  return (
    <div className="border rounded-lg overflow-hidden shadow bg-white">
      <img
        src={photo.download_url}
        alt={photo.author}
        className="w-full h-52 object-cover"
      />

      <div className="p-3 flex justify-between items-center">
        <p className="text-sm font-medium">{photo.author}</p>

        <button
          onClick={() => dispatch({ type: "TOGGLE_FAV", payload: photo })}
          className="text-xl"
        >
          {isFav ? "❤️" : "🤍"}
        </button>
      </div>
    </div>
  );
}
