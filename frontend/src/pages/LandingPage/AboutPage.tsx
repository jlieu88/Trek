import TripCard from '../../components/TripCard'

const AboutPage = () => {
  return (
    <>
      <div className="flex flex-col justify-center items-center">
        <div className="px-4 py-20 text-center">
          <h1 className="text-6xl font-bold">Turn group plans into real adventures.</h1><br/>
          <p className="text-xl text-center text-balance max-w-5xl mx-auto">
            Struggling to plan a group trip that actually makes it out of the group chat? Trek makes 
            planning a trip with your friends easy! Eliminate the need for messy Google Docs and centralize
            your group's ideas to design your ideal trip.
          </p>

        </div>
        <div className="flex flex-row w-full max-w-lg mt-8 px-4">
          <div className="px-10">
          <TripCard />
          </div>
          <div className="px-10">
          <TripCard />
          </div>
          <div className="px-10">
          <TripCard />
          </div>

        </div>
      </div>
    </>
  );
}

export default AboutPage;
