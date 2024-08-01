import {Tabs} from "@mantine/core";
import {IconBus, IconClock, IconMapPin, IconNotebook, IconReceipt} from "@tabler/icons-react";
import {RichTextEditor} from "@mantine/tiptap";
import {useEffect, useMemo} from "react";
import {useSelector} from "react-redux";
import {Trip} from "@trek-types/trip.ts";
import {HocuspocusProvider} from "@hocuspocus/provider";
import {useEditor} from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Collaboration from "@tiptap/extension-collaboration";
import {CollaborationCursor} from "@tiptap/extension-collaboration-cursor";
import {useAuth0} from "@auth0/auth0-react";
import {TripItem} from "@trek-types/trip-item/tripItem.ts";


const uri = import.meta.env.PROD ? "wss://" + window.location.hostname : "ws://localhost:3001";

const TripItemInfo = ({selected}: {selected: TripItem}) => {
    const {user} = useAuth0();

    const tempLoc = useSelector((state: {trip: {current: Trip}}) => state.trip.current.map && state.trip.current.map.locations && state.trip.current.map.locations[0]);

    const provider = useMemo(() => new HocuspocusProvider({
        name: selected?.key ?? "",
        url: `${uri}/collaboration`,
        connect: false
    }), [selected]);

    useEffect(() => {
        console.log(selected);
        if (selected) {
            provider.setConfiguration({
                ...provider.configuration,
                name: selected.key
            })
            console.log("name is ", selected.key)
            if (provider.isConnected) {
                provider.connect();
            }
        }
    }, [selected, provider]);

    const editor = useEditor({
        extensions: [
            StarterKit,
            Collaboration.configure({ document: provider.document, }),
            CollaborationCursor.configure({
                provider: provider,
                user: {
                    name: user?.name,
                    color: '#f783ac'
                }
            })
        ],
    });

    return (<>
        <div className="p-5">
            <Tabs defaultValue="location">
                <Tabs.List>
                    <Tabs.Tab value="location" leftSection={<IconMapPin/>}>
                        Location
                    </Tabs.Tab>
                    <Tabs.Tab value="schedule" leftSection={<IconClock/>}>
                        Schedule
                    </Tabs.Tab>
                    <Tabs.Tab value="budget" leftSection={<IconReceipt/>}>
                        Budget
                    </Tabs.Tab>
                    <Tabs.Tab value="transport" leftSection={<IconBus/>}>
                        Transportation
                    </Tabs.Tab>
                    <Tabs.Tab value="notes" leftSection={<IconNotebook/>}>
                        Notes
                    </Tabs.Tab>
                </Tabs.List>

                <div>
                    <Tabs.Panel value="location" className="py-2">
                        <h1 className="font-bold text-2xl">{tempLoc && tempLoc.title}</h1>
                        <span>{tempLoc && tempLoc.address}</span>
                    </Tabs.Panel>
                    <Tabs.Panel value="schedule" className="py-2">
                        <h1 className="font-bold text-2xl">Time</h1>
                        <span><b>From:</b> {(new Date(tempLoc && tempLoc.date.start)).toUTCString()}</span>
                        <br/>
                        <span><b>To:</b> {(new Date(tempLoc && tempLoc.date.end)).toUTCString()}</span>
                    </Tabs.Panel>
                    <Tabs.Panel value="budget" className="py-2">
                        <h1 className="font-bold text-2xl py-2">Budget</h1>
                        <span><b>Your Expenditures: $5</b></span>
                        <br/>
                        <span>Total Expenditures: $25</span>
                    </Tabs.Panel>
                    <Tabs.Panel value="transport" className="py-2">
                        <h1 className="font-bold text-2xl py-2">Transportation</h1>
                        <span><b>Transportation Type: </b>{tempLoc && tempLoc.transportation.type}</span> <br/>
                        <span><b>Distance: </b>{tempLoc && tempLoc.transportation.distance}</span><br/>
                        <span><b>Estimated Time: </b>{tempLoc && tempLoc.transportation.time}</span><br/>
                        <span><b>Total Cost: </b>{tempLoc && tempLoc.transportation.cost}</span>
                    </Tabs.Panel>
                    <Tabs.Panel value="notes" className="py-2">
                        <h1 className="font-bold text-2xl">Notes</h1>
                        {editor ? <RichTextEditor editor={editor} className="border">
                            <RichTextEditor.Toolbar sticky stickyOffset={60}>
                                <RichTextEditor.ControlsGroup>
                                    <RichTextEditor.Bold/>
                                    <RichTextEditor.Italic/>
                                </RichTextEditor.ControlsGroup>
                                <RichTextEditor.ControlsGroup>
                                    <RichTextEditor.H1/>
                                    <RichTextEditor.H2/>
                                    <RichTextEditor.H3/>
                                </RichTextEditor.ControlsGroup>
                                <RichTextEditor.ControlsGroup>
                                    <RichTextEditor.Link/>
                                    <RichTextEditor.Unlink/>
                                </RichTextEditor.ControlsGroup>
                            </RichTextEditor.Toolbar>
                            <RichTextEditor.Content/>
                        </RichTextEditor> : <h1>Loading...</h1>}
                    </Tabs.Panel>
                </div>
                <div className="px-10 py-3">
                </div>
            </Tabs>
        </div>

    </>);
}

export default TripItemInfo;
