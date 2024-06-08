import { Link } from "react-router-dom";

const UserProfileCard = () => {
    return (
        <div className="flex justify-center my-8 max-h-60 bg-trek-green-light rounded-md">
            <div className="grid grid-rows-2 sm:grid-cols-5 sm:gap-5 sm:grid-rows-1">
                <div className="flex justify-center sm:flex-none sm:col-span-2">
                    <img
                        src="https://www.cs.ubc.ca/sites/default/files/styles/profile_page/public/people/gregor-kiczales-2023-profile.jpg?h=8c577723&itok=HQl4iF8Z"
                        alt="Gregor Kiczales"
                        className="rounded-full p-2 sm:justify-end sm:p-5 sm:max-h-56"
                    />
                </div>
                <div className="mx-2 text-trek-green-dark sm:content-center sm:col-span-3">
                    <p className="text-center text-2xl font-bold sm:text-4xl sm:text-left sm:my-2">Gregor Kiczales</p>
                    <p className="text-center sm:text-left sm:my-2"><span>gregor@cs.ubc.ca</span> • <span>He/Him</span></p>
                    <div className="flex flex-row justify-center gap-2 sm:justify-start">
                        <Link to="/settings/profile">
                            <button className="bg-trek-green-dark text-trek-green-light rounded-md px-8 py-1 my-2">
                                Edit Profile
                            </button>
                        </Link>
                        <button className="bg-trek-green-dark text-trek-green-light rounded-md px-8 py-1 my-2">
                            <img src="../../assets/share.png" alt="Share" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default UserProfileCard;
