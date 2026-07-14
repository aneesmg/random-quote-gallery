import { useState, useEffect } from 'react';
import axios from 'axios';

const ACCESS_KEY = 'U1xBMLIpb4Zy_Kog77i0fHllGnpRBmI6-ubxEEIiA58';
const BASE_URL = 'https://api.unsplash.com/search/photos';

const useUnsplash = (query) => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query) return;

    let cancelled = false;
    const fetchImages = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data } = await axios.get(BASE_URL, {
          params: { query, per_page: 30 },
          headers: { Authorization: `Client-ID ${ACCESS_KEY}` },
        });
        if (!cancelled) {
          setImages(data.results);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
          setImages([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchImages();
    return () => { cancelled = true; };
  }, [query]);

  return { images, loading, error };
};

export default useUnsplash;
