import React, { useEffect, useRef, useState } from "react";
import Card from "../Component/Crad";
import useInfiniteScroll from "../Hooks/useInfiniteScroll";

export default function Home() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const lastItemRef = useRef(null);

  const fetchItems = async () => {
    setLoading(true);

    try {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/photos?_limit=20&_page=${page}`
      );
      const data = await res.json();
      
      console.log('Fetched data:', data);
      console.log('Items length:', data.length);

      setItems((prev) => [...prev, ...data]);
    } catch (error) {
      console.error('Error fetching items:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [page]);

  useInfiniteScroll(lastItemRef, loading, () => setPage((prev) => prev + 1));

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        Infinite Scroll Project 
      </h1>

      <div className="text-center mb-4 text-sm text-gray-600">
        Loaded items: {items.length}
      </div>

      {/* Grid of cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {items.map((item, index) => (
          <div
            key={`${item.id}-${index}`}
            ref={index === items.length - 1 ? lastItemRef : null}
          >
            <Card item={item} />
          </div>
        ))}
      </div>

      {/* Loading text */}
      {loading && (
        <p className="text-center mt-4 text-lg animate-pulse">Loading more...</p>
      )}
    </div>
  );
}
