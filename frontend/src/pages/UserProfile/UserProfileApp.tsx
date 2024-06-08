import { Link } from "react-router-dom";
import TripCard from "../../components/TripCard";
import UserProfileCard from "./UserProfileCard";
import {ScrollArea} from "@mantine/core";
import useSize from "./Helpers/UseSize.tsx";

const UserProfileApp = () => {
  const windowSize = useSize();

  return (
      <div className="h-screen max-h-screen font-mono px-10 py-10">
        <UserProfileCard/>
        <div className="flex flex-col">
          <ScrollArea h={windowSize.h - 60 - 240 - 40 - 35 - (windowSize.w < 640 ? 15 : 0)} type="always" pb={5}>
            {/*<p>{windowSize.h} - 60 - 240 - 40 - 35 - (windowSize.w {'<'} 640 ? 15 : 0) = {windowSize.h - 60 - 240 - 40 - 35 - (windowSize.w < 640 ? 15 : 0)} </p>*/}
            <div className="lg:grid lg:grid-cols-2 lg:gap-2">
              <Link to="/trip/UUID/overview">
                <TripCard/>
              </Link>
              <Link to="/trip/UUID/overview">
                <TripCard/>
              </Link>
              <Link to="/trip/UUID/overview">
                <TripCard/>
              </Link>
              <Link to="/trip/UUID/overview">
                <TripCard/>
              </Link>
              <Link to="/trip/UUID/overview">
                <TripCard/>
              </Link>
              <Link to="/trip/UUID/overview">
                <TripCard/>
              </Link>
              <Link to="/trip/UUID/overview">
                <TripCard/>
              </Link>
              <Link to="/trip/UUID/overview">
                <TripCard/>
              </Link>
            </div>
          </ScrollArea>
        </div>
        <footer className="flex justify-center">
          <button className="flex justify-center w-screen rounded-full bg-trek-green-light text-trek-green-dark text-4xl">
            +
          </button>
        </footer>
      </div>
  )
}

export default UserProfileApp;
