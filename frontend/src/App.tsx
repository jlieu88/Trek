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
import { ModalsProvider } from "@mantine/modals";
import SettingsAppShell from "./components/appshells/SettingsAppShell";
import ProfileSettingsApp from "./pages/ProfileSettings/ProfileSettingsApp";
import ErrorBoundary from "./pages/FallBack/FallBackApp";

const theme = createTheme({

});

function App() {

  return (
    <MantineProvider theme={theme}>
      <ErrorBoundary>
        <ModalsProvider>
          <BrowserRouter basename="/">
            <Routes>
              <Route path="/" element={<LandingPageApp />} />
              <Route path="/details" element={<TripDetailsApp />} />
              <Route path="/timeline" element={<TripTimelineApp />} />
              <Route path="/profile" element={<UserProfileApp />} />

            /** Settings */
              <Route path="/settings" element={<SettingsAppShell />}>
                <Route index element={<ProfileSettingsApp />} />
                <Route path="profile" element={<ProfileSettingsApp />} />
                <Route path="account" element={<AccountSettingsApp />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </ModalsProvider>
      </ErrorBoundary>
    </MantineProvider>
  )
}

export default App;
