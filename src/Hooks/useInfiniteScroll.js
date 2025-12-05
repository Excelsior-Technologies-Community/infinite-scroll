import { useEffect } from "react";

export default function useInfiniteScroll(ref, loading, onLoadMore) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading) {
          onLoadMore();
        }
      },
      { threshold: 1 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, [loading, ref, onLoadMore]);
}
