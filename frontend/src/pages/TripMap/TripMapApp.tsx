import { RichTextEditor } from '@mantine/tiptap'
import StarterKit from '@tiptap/starter-kit'
import { useEditor } from '@tiptap/react';
import {useSelector} from "react-redux";
import {State} from "../../../Interfaces.ts";

const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

const TripMapApp = () => {
  const trip = useSelector((state: State) => state.trip);
  const tempLoc = trip.tripLocations[0];
  const editor = useEditor({extensions: [StarterKit], content: trip.tripNotes});

  return (
    <>
      <div className="h-dvh">
        <iframe className="w-full h-3/5"
          title="Map of trip"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps/embed/v1/place?key=${apiKey}
            &q=ICICS+Building,VancouverBC`}>
        </iframe>
        <div className="flex">
          <div>
            <div className="px-10 py-3">
              <h1 className="font-bold text-2xl">{tempLoc.title}</h1>
              <span>{tempLoc.address}</span>
            </div>
            <div className="px-10 py-2">
              <h1 className="font-bold text-2xl">Time</h1>
              <span><b>From:</b> {(new Date(tempLoc.date.start)).toUTCString()}</span>
              <br />
              <span><b>To:</b> {(new Date(tempLoc.date.end)).toUTCString()}</span>
            </div>
            <div className="px-10">
              <h1 className="font-bold text-2xl py-2">Budget</h1>
              <span><b>Your Expenditures: $5</b></span>
              <br />
              <span>Total Expenditures: $25</span>
            </div>
            <div className="px-10">
              <h1 className="font-bold text-2xl py-2">Transportation</h1>
              <span><b>Transportation Type: </b>{tempLoc.transportation.type}</span> <br />
              <span><b>Distance: </b>{tempLoc.transportation.distance}</span><br />
              <span><b>Estimated Time: </b>{tempLoc.transportation.time}</span><br />
              <span><b>Total Cost: </b>{tempLoc.transportation.cost}</span>
            </div>
          </div>
          <div className="px-10 py-3">
            <h1 className="font-bold text-2xl">Notes</h1>
            <RichTextEditor editor={editor} className="border">
              <RichTextEditor.Toolbar sticky stickyOffset={60}>
              <RichTextEditor.ControlsGroup>
                <RichTextEditor.Bold />
                <RichTextEditor.Italic />
              </RichTextEditor.ControlsGroup>
              </RichTextEditor.Toolbar>
              <RichTextEditor.Content />
            </RichTextEditor>
          </div>

        </div>
      </div>
    </>
  )
}

export default TripMapApp;
