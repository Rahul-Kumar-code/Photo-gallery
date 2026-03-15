export default function PhotoCard({photo, isFav, toggleFav}){
  return(
   <div className="border rounded-lg overflow-hidden shadow">
    <img src={photo.download_url}
    alt={photo.author}
    className="w-full h-48 object-cover"/>

    <div className="flex justify-between items-center p-3">
      <p className="text-sm font-semibold">{photo.author}</p>
      <button className="text-2xl" onClick={()=>toggleFav(photo.id)}>{isFav?  "❤️" : "🤍"}</button>
    </div>
   </div>
  );
}