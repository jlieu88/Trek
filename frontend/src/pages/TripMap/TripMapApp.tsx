import map from "../../assets/map.png"
 
const TripMapApp = () => {
  return (
    <>
      <div className="grid grid-cols-5">
        <h1 className="font-bold text-5xl col-span-1 text-center py-3">Trek</h1>
        <div className="col-span-4 h-full">
          <img src={map} alt="Map of trip planner" className="w-full p-0 aspect-square object-contain" />
        </div>
      </div>
    </>
  )
}

export default TripMapApp;
