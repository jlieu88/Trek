import { Link } from "react-router-dom";
import TripCard from "../../components/TripCard";
import UserProfileCard from "./UserProfileCard";

const UserProfileApp = () => {
  return (
    <div className="h-screen max-h-screen font-mono px-16 overflow-auto">
      <UserProfileCard />
      <div className="flex flex-col">
        <div className="flex flex-col my-4 gap-2 max-h-[540px] overflow-scroll">
          <Link to="/trip/UUID/overview">
            <TripCard />
          </Link>
          <Link to="/trip/UUID/overview">
            <TripCard />
          </Link>
          <Link to="/trip/UUID/overview">
            <TripCard />
          </Link>
          <Link to="/trip/UUID/overview">
            <TripCard />
          </Link>
          <Link to="/trip/UUID/overview">
            <TripCard />
          </Link>
          <Link to="/trip/UUID/overview">
            <TripCard />
          </Link>
          <Link to="/trip/UUID/overview">
            <TripCard />
          </Link>
          <Link to="/trip/UUID/overview">
            <TripCard />
          </Link>
        </div>
        <button className="flex justify-center rounded-full bg-trek-green-light text-trek-green-dark text-4xl">
          +
        </button>
      </div>
    </div>
  )
}

export default UserProfileApp;
