import {SpaceProvider, useSpace} from "@ably/spaces/react";
import {Outlet, useParams} from "react-router-dom";
import {useContext, useEffect, useMemo} from "react";
import {UserContext} from "../../../App.tsx";
import {getMemberColor} from "@components/ably/utils/mockColors.ts";

const TripOutletWrapper = ({tripError}: {tripError: any}) => {
    const userContext = useContext(UserContext);
    const memberColor = useMemo(getMemberColor, []);

    /** 💡 Get a handle on a space instance 💡 */
    const { space } = useSpace();

    /** 💡 Enter the space as soon as it's available 💡 */
    const name = userContext.name;
    useEffect(() => {
        console.log(name);
        console.log(space);
        if (!tripError)
            space?.enter({ name, memberColor });
    }, [space]);
    return (
        // <SpaceProvider name={spaceName}>
            <Outlet />
        // </SpaceProvider>
    );
};

export default TripOutletWrapper;
