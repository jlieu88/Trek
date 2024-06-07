import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPageApp from "./pages/LandingPage/LandingPageApp";
import AccountSettingsApp from "./pages/AccountSettings/AccountSettingsApp";
import TripDetailsApp from "./pages/TripDetails/TripDetailsApp";
import TripMapApp from "./pages/TripMap/TripMapApp";
import TripOverviewApp from "./pages/TripOverview/TripOverviewApp";
import TripTimelineApp from "./pages/TripTimeline/TripTimelineApp";
import UserProfileApp from "./pages/UserProfile/UserProfileApp";
import './App.css';
import '@mantine/core/styles.css';
import { createTheme, MantineProvider } from '@mantine/core';
import Error404App from "./pages/Error404Page/Error404App.tsx";

const theme = createTheme({

});

function App() {

  return (
      <MantineProvider theme={theme}>
        <BrowserRouter basename="/">
          <Routes>
            <Route path="/" element={ <LandingPageApp /> } />
            <Route path="/settings" element={ <AccountSettingsApp /> } />
            <Route path="/details" element={ <TripDetailsApp /> } />
            <Route path="/map" element={ <TripMapApp /> } />
            <Route path="/overview" element={ <TripOverviewApp /> } />
            <Route path="/timeline" element={ <TripTimelineApp /> } />
            <Route path="/profile" element={ <UserProfileApp /> } />
            <Route path="/404" element={ <Error404App /> } />
          </Routes>
        </BrowserRouter>
      </MantineProvider>
  )
}

export default App;
