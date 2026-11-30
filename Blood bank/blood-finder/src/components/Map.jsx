import { CiLocationArrow1 } from "react-icons/ci";
import { FaSearch } from "react-icons/fa";
import { MdMyLocation } from "react-icons/md";
import { APIProvider } from "../../node_modules/@vis.gl/react-google-maps/dist/components/api-provider.d";
const Map = () => {
  const handleSearch = () => {
    if (!searchQuery || !window.google) return;
    const geocoder = new window.google.maps.Geocoder();
    geocoder.geocode({ address: searchQuery }, (results, status) => {
      if (status === "OK") {
        const location = results[0].geometry.location;
        setMapCenter({ lat: location.lat(), lng: location.lng() });
      } else {
        setMessage({
          text: `Geocode was not successful for the following reason: ${status}`,
          type: "error",
        });
      }
    });
  };

  const handleUseMyLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) =>
          setMapCenter({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          }),
        () =>
          setMessage({
            text: "Error: The Geolocation service failed.",
            type: "error",
          })
      );
    } else {
      setMessage({
        text: "Error: Your browser doesn't support geolocation.",
        type: "error",
      });
    }
  };
  return (
    <div className="pt-6 flex items-center justify-center flex-col gap-4">
      <h1 className="font-extrabold text-3xl text-gray-500">
        Search donner near your location
      </h1>
      <div className="flex items-center justify-between gap-2">
        <label className="input w-3xl ">
          <CiLocationArrow1 />
          <input
            type="search"
            required
            placeholder="Type your location"
            className=" "
          />
          <button onClick={handleUseMyLocation}>
            <MdMyLocation />
          </button>
        </label>
        <button className="btn btn-square" onClick={handleSearch}>
          <FaSearch />
        </button>
      </div>
      <div
        style={{ height: "60vh", width: "100%" }}
        className="rounded-lg shadow-inner  border-gray-200 dark:border-gray-700"
      >
        <APIProvider apiKey="YOUR_API_KEY">
          <Map
            style={{ width: "100vw", height: "100vh" }}
            defaultCenter={{ lat: 22.54992, lng: 0 }}
            defaultZoom={3}
            gestureHandling={"greedy"}
            disableDefaultUI={true}
          />
        </APIProvider>
      </div>
    </div>
  );
};

export default Map;
