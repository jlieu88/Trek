import { useEffect } from 'react';
import { RichTextEditor, Link } from '@mantine/tiptap'
import StarterKit from '@tiptap/starter-kit'
import { useEditor } from '@tiptap/react';
import {Tabs} from '@mantine/core';
import {IconBus, IconClock, IconMapPin, IconNotebook, IconReceipt} from '@tabler/icons-react';

const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

const content = '<h3>Trip details</h3><br /><p>This is where I go into detail about all the fun we are going to have, etc.</p>';

const TripMapApp = () => {
  const editor = useEditor({extensions: [StarterKit, Link], content: content}); 

  /** Set Page Title To "Map" */
  useEffect(() => {
    document.title = "Map";
  }, []);

  return (
    <>
      <div className="flex flex-col">
        <iframe className="w-full h-[60vh]"
          title="Map of trip"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps/embed/v1/place?key=${apiKey}
            &q=ICICS+Building,VancouverBC`}>
        </iframe>
        <div className="p-5">
          <Tabs defaultValue="location">
            <Tabs.List>
              <Tabs.Tab value="location" leftSection={<IconMapPin />}>
                Location
              </Tabs.Tab>
              <Tabs.Tab value="schedule" leftSection={<IconClock />}>
                Schedule
              </Tabs.Tab>
              <Tabs.Tab value="budget" leftSection={<IconReceipt />}>
                Budget
              </Tabs.Tab>
              <Tabs.Tab value="transport" leftSection={<IconBus />}>
                Transportation
              </Tabs.Tab>
              <Tabs.Tab value="notes" leftSection={<IconNotebook />}>
                Notes
              </Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value="location" className="py-2">
              <h1 className="font-bold text-2xl">ICICS Building</h1>
              <span>2366 Main Mall, Vancouver, BC V6T 1Z4</span>
            </Tabs.Panel>
            <Tabs.Panel value="schedule" className="py-2">
              <h1 className="font-bold text-2xl">Time</h1>
              <span><b>From:</b> 12:30 pm, Saturday Jan 25th, 2025</span>
              <br />
              <span><b>To:</b> 2:00 pm, Tuesday Feb 4th, 2025</span>
            </Tabs.Panel>
            <Tabs.Panel value="budget" className="py-2">
              <h1 className="font-bold text-2xl py-2">Budget</h1>
              <span><b>Your Expenditures: $5</b></span>
              <br />
              <span>Total Expenditures: $25</span>
            </Tabs.Panel>
            <Tabs.Panel value="transport" className="py-2">
              <h1 className="font-bold text-2xl py-2">Transportation</h1>
              <span><b>Transportation Type: -----</b></span> <br />
              <span><b>Distance: -----</b></span><br />
              <span><b>Estimated Time: -----</b></span><br />
              <span><b>Total Cost: -----</b></span>
            </Tabs.Panel>
            <Tabs.Panel value="notes" className="py-2">
              <h1 className="font-bold text-2xl">Notes</h1>
              <RichTextEditor editor={editor} className="border">
                <RichTextEditor.Toolbar sticky stickyOffset={60} className="flex">
                  <RichTextEditor.ControlsGroup>
                    <RichTextEditor.Bold />
                    <RichTextEditor.Italic />
                    <RichTextEditor.Strikethrough />
                  </RichTextEditor.ControlsGroup>

                  <RichTextEditor.ControlsGroup>
                    <RichTextEditor.H1 />
                    <RichTextEditor.H2 />
                    <RichTextEditor.H3 />
                  </RichTextEditor.ControlsGroup>

                  <RichTextEditor.ControlsGroup>
                    <RichTextEditor.Link />
                    <RichTextEditor.Unlink />
                  </RichTextEditor.ControlsGroup>
                </RichTextEditor.Toolbar>

                <RichTextEditor.Content />
              </RichTextEditor>
            </Tabs.Panel>
          </Tabs>
        </div>
      </div>
    </>
  )
}

export default TripMapApp;