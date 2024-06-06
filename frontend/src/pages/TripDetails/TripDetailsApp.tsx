import { useEffect } from "react";
import EditorSidebar from "../../components/EditorSidebar";

const TripDetailsApp = () => {
  
  // Setting the title of the page
	useEffect(() => {
		document.title = "Trip Details";
	}, []);

  return (
    <>
      <div style={{height: "100vh", width: "100vw"}}>
        {/* TODO: Add navbar component when ready */}
        <EditorSidebar showImage={true} />
      </div>
    </>
  )
}

export default TripDetailsApp;
