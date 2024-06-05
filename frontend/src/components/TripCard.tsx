
const TripCard = () => {
  return (
    <div className="border border-gray-300 shadow-md p-3">
      <h1>Name of my trip</h1>
      <br />
      <div>
        <img src="https://cs110.students.cs.ubc.ca/images/GregorKiczales.jpg" alt="Image of user GregorK" className="rounded-full" />
        <img src="https://cs110.students.cs.ubc.ca/images/GregorKiczales.jpg" alt="Image of user Gregor2" className="rounded-full" />
        <img src="https://cs110.students.cs.ubc.ca/images/GregorKiczales.jpg" alt="Image of user Gregor3" className="rounded-full" />
        <img src="https://cs110.students.cs.ubc.ca/images/GregorKiczales.jpg" alt="Image of user Gregor4" className="rounded-full" />
      </div>
      <br />
      <div className="bg-gray-200">
        <span>Jan 4, 2025 &mdash; Feb 4, 2025</span>
      </div>
    </div>

  );

}

export default TripCard;
