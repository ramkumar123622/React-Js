import { fetchGIF, fetchPhotos, fetchVideos } from "@/api/mediaApi";
import { setError, setLoading, setResults } from "@/redux/features/searchSlice";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import ResultCard from "./ResultCard";

export default function ResultGrid() {
  const { query, activeTab, results, loading, error } = useSelector(
    (store) => store.search
  );
  const dispatch = useDispatch();

  useEffect(() => {
    const getData = async () => {
      try {
        dispatch(setLoading());
        let data = [];
        if (activeTab == "photos") {
          let response = await fetchPhotos(query);
          data = response.results.map((item) => ({
            id: item.id,
            type: "photo",
            title: item.alt_description,
            thumbnail: item.urls.small,
            src: item.urls.full,
          }));
        }
        if (activeTab == "videos") {
          let response = await fetchVideos(query);
          data = response.videos.map((item) => ({
            id: item.id,
            type: "video",
            title: item.user.name || "video",
            thumbnail: item.image,
            src: item.video_files[0].link,
          }));
        }
        if (activeTab == "gif") {
          let response = await fetchGIF(query);
          data = response.results.map((item) => ({
            id: item.id,
            type: "gif",
            title: item.title || "GIF",
            // thumbnail: item.media_formats.tinygif.url,
            // src: item.media_formats.gif.url,
            thumbnail: item.media_formats.nanogif?.url,
            src: item.media_formats.mediumgif?.url,
          }));
        }
        dispatch(setResults(data));
      } catch (err) {
        dispatch(setError(err.message));
      }
      console.log(data);
    };
    getData();
  }, [query, activeTab]);

  if (error) return <h1>Error</h1>;
  if (loading) return <h1>Loading...</h1>;
  return (
    <div className="flex flex-wrap justify-between gap-5 overflow-auto px-10">
      {results.map((item, index) => {
        return (
          <div key={index}>
            <ResultCard item={item} />
          </div>
        );
      })}
    </div>
  );
}
