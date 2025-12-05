import React from "react";
import chatGPTImage from "../assets/img/ChatGPT Image Aug 5, 2025, 07_08_01 PM.png";

export default function Card({ item }) {
  return (
    <div className="bg-white shadow border border-gray-300 rounded p-3 hover:shadow-lg transition">
      <img 
        src={chatGPTImage} 
        alt={item.title} 
        className="rounded w-full h-48 object-cover" 
        onError={(e) => {
          console.error('Image failed to load:', chatGPTImage);
          e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMiIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pgo8L3N2Zz4K';
        }}
        onLoad={() => console.log('Local image loaded successfully')}
      />
      <p className="mt-2 text-sm font-medium">{item.title}</p>
    </div>
  );
}
