import { useEffect } from "react";
import LandingPageTitle from "./components/LandingPageTitle.tsx";
import { Box } from "@mantine/core";
import HorizontalScrollCardCarousel from "./components/CardCarousel.tsx";
import GoogleDocs from "./components/ditch-the-google-docs/GoogleDocs.tsx";
import Travy from "./components/travy/Travy.tsx";


const LandingPageApp = () => {
    /** Set Page Title To "Trek" */
    useEffect(() => {
        document.title = "Trek";
    }, []);

    return (
        <>
            <Box className="h-full w-full">

                <LandingPageTitle />


                <div className="bg-gradient-to-r from-[#f0f4fa] to-[#ffffff] h-screen flex items-center justify-center">
                    <div className="flex w-full max-w-6xl mx-auto px-4">
                        {/* Left side with heading and description */}
                        <div className="flex-1 max-w-[50%] pr-8">
                            <h1 className="text-[36px] font-semibold font-lexend mb-4 leading-[1.3]">
                                Google Docs was Never Designed for Trip Planning
                            </h1>
                            <p className="text-lg text-slate-700 font-lexend">
                                Say goodbye to chaotic planning and endless revisions.<br />
                                Say hello to Trek, built by travellors, for travellors. Trek provides a
                                collaborative trip planner that is easy to use, helping you effortlessly
                                organize your travel plans with what you want to do.
                            </p>
                        </div>

                        {/* Right side with GoogleDocs component */}
                        <div className="flex-none pl-16">
                            <GoogleDocs />
                        </div>
                    </div>
                </div>

                <div className="bg-gradient-to-r from-[#f0f4fa] to-[#ffffff] h-screen flex items-center justify-center">

                    <div className="flex w-full max-w-6xl mx-auto px-4">
                        {/* Right side with GoogleDocs component */}
                        <div className="flex-none pr-16">
                            <Travy />
                        </div>
                        {/* Left side with heading and description */}
                        <div className="flex-1 max-w-[50%] pl-4">
                            <div className="flex items-center justify-center h-full">
                                <div>
                                    <h1 className="text-[36px] font-semibold font-lexend mb-4 leading-[1.3]">
                                        Travel with a 24/7 Personal Travel Assistant
                                    </h1>
                                    <p className="text-lg text-slate-700 font-lexend">
                                        Meet Travy, your personal travel assistant. Travy is here to help you plan your
                                        trip, answer your questions, and provide recommendations based on your preferences.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>


                <HorizontalScrollCardCarousel />


                {/* <TextParallaxContentExample /> */}


                {/* <section className="h-full w-full flex justify-center items-center">
                    <LandingPage />
                </section>
                <section className="h-full w-full flex justify-center items-center sm: full-size">
                    <AboutPage />
                </section>
                <section className="min-h-screen w-screen flex justify-center items-center">
                    <SignUpContactPage />
                </section> */}
            </Box>
        </>
    );
}

export default LandingPageApp;
