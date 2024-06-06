import { useEffect } from "react";
import EditorSidebar from "../../components/EditorSidebar";

const TripDetailsApp = () => {
  
  // Setting the title of the page
	useEffect(() => {
		document.title = "Trip Details";
	}, []);

  return (
    <>
      {/* TODO: Add navbar component when ready */}
      <EditorSidebar />
    </>
  )
}

export default TripDetailsApp;
