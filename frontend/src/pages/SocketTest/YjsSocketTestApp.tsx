// import { DragDropContext, Draggable, Droppable, OnDragEndResponder } from '@hello-pangea/dnd';
// import { TripItem } from '@trek-types/trip';
// import React, { useEffect, useState } from 'react';
// import { Socket } from 'socket.io-client';
// import * as Y from 'yjs';
// import DestinationTripItemCard from '../TripTimeline/components/itinerary/cards/DestinationTripItemCard';
// import { Container, Text } from '@mantine/core';
// import classes from './DndList.module.css';
// import cx from 'clsx';
// import { useListState } from '@mantine/hooks';
// import { deserializeTripItems, SerializedTripItem, TripItemWithDestination, useFetchMultipleDestinations } from './utils/util';
// import { Destination } from '@trek-types/destination';
// import { IconRoute } from '@tabler/icons-react';
// import { useSocket } from '../../hooks/UseSocket';

// export type TripItemWithoutIndex = Omit<TripItem, 'index'>;

// const YjsSocketTestApp: React.FC = () => {
//   const [itemList, handler] = useListState<TripItemWithoutIndex>([]);
//   const [fromIndex, setFromIndex] = useState<number>(0);
//   const [toIndex, setToIndex] = useState<number>(0);
//   const [socket, setSocket] = useState<Socket | null>(null);
//   const [ydoc] = useState(() => new Y.Doc());
//   const yarray = ydoc.getArray<SerializedTripItem>('items');

//   const socketFromContext = useSocket();


//   useEffect(() => {
//     if (socketFromContext) {
//       setSocket(socketFromContext);
//     }
//   }, [socketFromContext]);


//   useEffect(() => {
//     // Connect to the Socket.IO server with the specific namespace
//     // const socketInstance = io('http://localhost:3000/tripItemCollaboration');

//     if (socket) {
//       socket?.emit('joinRoom', '5a76daa8-402a-4351-967f-8b9aadc9bd7c');


//       // Listen for the initial list from the server
//       socket?.on('initialList', (update) => {
//         console.log('Initial list received');
//         Y.applyUpdate(ydoc, new Uint8Array(update));
//         handler.setState(deserializeTripItems(yarray.toArray()));
//       });

//       // Listen for updates
//       socket?.on('updateList', (update) => {
//         Y.applyUpdate(ydoc, new Uint8Array(update));
//         handler.setState(deserializeTripItems(yarray.toArray()));
//       });

//       // Observe changes in the Y.Array and update the state
//       yarray.observe(() => {
//         handler.setState(deserializeTripItems(yarray.toArray()));
//       });

//       // Cleanup on component unmount
//       return () => {
//         socket?.disconnect();
//         yarray.unobserve(() => handler.setState(deserializeTripItems(yarray.toArray())));
//       };
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [ydoc, yarray, socket]);

//   // // Function to add an item (for testing)
//   // const addItem = () => {
//   //   yarray.push([String.fromCharCode(65 + yarray.length)]);
//   //   if (socket) {
//   //     socket.emit('updateList', Y.encodeStateAsUpdate(ydoc));
//   //   }
//   // };

//   // Function to move an item
//   const moveItemManually = () => {
//     const item = yarray.get(fromIndex);
//     yarray.delete(fromIndex, 1);
//     yarray.insert(toIndex, [item]);
//     if (socket) {
//       socket.emit('updateList', Y.encodeStateAsUpdate(ydoc));
//     }
//   };

//   const handleDragEnd: OnDragEndResponder = (result) => {
//     const { source, destination } = result;
//     console.log("source", source);
//     console.log("destination", destination);

//     if (!destination) {
//       return;
//     }

//     // If move is not re-ordering -> return
//     if (source.droppableId === destination.droppableId &&
//       source.index === destination.index) {
//       return;
//     }

//     // If move is within the same list (timeline), reorder that list
//     if (source.droppableId === destination.droppableId) {
//       // Reorder the Yjs array according to the drag-and-drop operation
//       // Reorder the Yjs array according to the drag-and-drop operation
//       const item = yarray.get(source.index);
//       yarray.delete(source.index, 1);
//       yarray.insert(destination.index, [item]);

//       // Emit the updated state to the server
//       if (socket) {
//         socket.emit('updateList', Y.encodeStateAsUpdate(ydoc));
//       }
//       return;
//     }


//     return;
//   }

//   const { destinationPairs } = useFetchMultipleDestinations(itemList);

//   useEffect(() => {
//     console.log(destinationPairs)
//   }, [destinationPairs]);

//   const AddTransportationBtn: React.FC = () => {
//     return (
//       <div className="relative">
//         <div className="opacity-0 hover:opacity-100 w-full h-4 hover:h-16 transition-all duration-300 flex items-center justify-center">
//           <IconRoute />
//         </div>
//       </div>
//     );
//   };

//   const dateOptions: Intl.DateTimeFormatOptions = {
//     hour: 'numeric',
//     minute: 'numeric',
//     hour12: true,
//   };


//   const renderDestinationItem = (item: TripItemWithoutIndex, destination: Destination, index: number) => (
//     <>
//       {index != 0 && <AddTransportationBtn />}
//       {/* {<Text ml={'xl'}>{item.start_time?}</Text>} */}
//       <Text ml={"xl"}>{item.start_time?.toLocaleTimeString('en-US', dateOptions)}</Text>
//       <Draggable key={index} index={index} draggableId={item.item_id.toString() + index}>
//         {(provided, snapshot) => (
//           <div
//             className={`${cx(classes.item, { [classes.itemDragging]: snapshot.isDragging })} bg-slate-50`}
//             {...provided.draggableProps}
//             {...provided.dragHandleProps}
//             ref={provided.innerRef}
//           >
//             <DestinationTripItemCard destination={destination} />
//           </div>
//         )}
//       </Draggable>
//     </>
//   );

//   const items = destinationPairs.map((pair: TripItemWithDestination, index: number) => (

//     // item is a DestinationItem, render a destination item using renderDestinationItem()
//     // item is a TransportationItem, render a transportation item using renderTransportationItem()

//     ((pair.tripItem.item_type === 'destinations') && pair.destination) ? renderDestinationItem(pair.tripItem, pair.destination, index) : <></>

//   ));

//   return (
//     <div>
//       <h1>YJS Test</h1>
//       <p>Check the console for connection status.</p>
//       <div className="flex flex-col">

//         <DragDropContext onDragEnd={handleDragEnd}>

//           <Container p={0} pt={15} h={""} w={400} style={{ overflow: "hidden" }}>


//             <Droppable droppableId="timeline-test" direction="vertical">
//               {(provided) => (
//                 <div {...provided.droppableProps} ref={provided.innerRef}>
//                   {items}
//                   {provided.placeholder}
//                 </div>
//               )}
//             </Droppable>

//           </Container>

//         </DragDropContext>

//       </div>
//       <div>
//         <input type="number" value={fromIndex} onChange={(e) => setFromIndex(parseInt(e.target.value, 10))} />
//         <input type="number" value={toIndex} onChange={(e) => setToIndex(parseInt(e.target.value, 10))} />
//         <button onClick={moveItemManually}>Move</button>
//       </div>
//     </div>
//   );
// };

// export default YjsSocketTestApp;
