import { useEffect, useState } from "react";

export default function useQuotes() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://zenquotes.io/api/quotes")
      .then((res) => res.json())
      .then((data) => {
        // Transform to match our format
        const formatted = data.map((item) => ({
          text: item.q,
          author: item.a,
        }));
        setQuotes(formatted);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching quotes:", error);
        setLoading(false);
      });
  }, []);

  return { quotes, loading };
}
