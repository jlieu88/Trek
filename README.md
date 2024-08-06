![Production Deployment](https://github.com/ubc-cpsc455-2024S/project-04_trekkers/actions/workflows/deploy-production.yml/badge.svg)
![Tests](https://github.com/ubc-cpsc455-2024S/project-04_trekkers/actions/workflows/run-tests.yml/badge.svg)

<a href="#">
    <img src="images/Trek-logo-and-tagline.png" alt="Backbenchers Logo" title="Backbencers" align="right" height="60" />
</a>

# Trek

## About This Project

Have you ever tried to plan a group trip with your friends, but it never left
the group chat? Trek is designed for you, making it easy with
real-time collaboration, interactive maps, and personalized recommendations!
With Trek, you'll easily be able to create and share the perfect trip.


## Task Requirements
Last Updated August 5, 2024

### Minimal
- User profiles & accounts
  - [X] Users can create, view, edit, and delete profiles
    - User profile pages
    - Authentication page (and/or other third-party integrations)
    - User settings page
    - Persistent user data storage in MongoDB
- Trips
  - [X] Users can create, manage, and modify trips
    - Trip creation / editing page
    - Page to view all the trips for a user
    - Store user trip information in Mongo when done
  - [X] Users can delete trips
  - [X] Users can share trip iternaries with others, with different access levels
  - [X] Users can use APIs to fetch destination information
  - [X] Users can display trip details and routes on a map

### Standard
- Users
  - [X] Users can set and update travel preferences in their profiles
  - [X] Users can set and update privacy settings
- Trips
  - [X] Users can interact with a map to modify trip routes and details
    - (Jul 26) We are planning to complete this standard goal during our group
      work session on July 28. The design is already prepared, which gives us
      confidence we have the technical ability to accomplish it by the deadline.
- Trip Budgets
  - [X] Users can manage trip budgets (e.g. transportation, housing. etc.)
    - (Jul 26)
- Trip Recommendations
  - [X] Collects and stores user data for personalized trip recommendations
  - [X] Analyzes user data using AI to identify patterns and preferences
    - (Jul 26) We already have a proof-of-concept for this, however the
      development work is not done yet. Since we have the design we are aiming
      to complete this on our work session Jul 28.
  - [X] Generates personalized trip recommendations based on analyzed user data
    - (Jul 26) See the point above this one
### Stretch
- Trips
  - [ ] Users can duplicate existing trip itineraries for new trips
  - [ ] Users can set transportation of getting to an item of an itinerary
  - [ ] Users can see weather information of a destination
- Trip Budgets
  - [X] Users get personalized budget alerts and recommendations to stay within a budget
- Trip Recommendations
  - [ ] Users can give feedback on generated recommendations
  - [ ] User feedback can affect future recommendations
  - [ ] Comprehensive documentation is provided to the users about how trip recommendations work
- Chatbot
  - [X] Integrated chatbot gives users help with trip planning tasks and gives suggestions based on user input
  - [X] Chatbot can adapt to user preferences and give personalized responses
  - [X] Chatbot collects user feedback for continuous improvement

## Technology Used
### Unit 1: HTML/CSS/JavaScript
HTML, CSS, and JavaScript played a major role in our project, as they are the
founding blocks of the libraries we depend on. HTML and CSS were used for
styling the website, while most of our frontend code and all of our backend code
was written in TypeScript and then compiled to JavaScript.

### Unit 2: React, Redux
We used React as our primary frontend development tool in addition with
React-Router for having URL paths to facilitate sharing. Redux was used to store
our UI state across all of our pages, and we used asynchronous thunks to store
our UI's state that needed to persist across pages.

### Unit 3: NodeJS, Express
Express with NodeJS was our backend system. We used Express to handle most of
our API calls under /api/v1/..., while also connecting our Express server with
PayloadCMS to manage content (e.g. destinations, admins, images). Lastly, we
used Express with express-ws and socket.io to facilitate WebSocket connections
for our realtime collaborative features.

### Unit 4: MongoDB
MongoDB was used to store all of our data (i.e. trips, users, trip items, etc.).
Our Mongo database was updated using Mongoose and PayloadCMS schemas. We also
used three MongoDB Atlas clusters for our project (Production, Development, QA
testing).

### Unit 5: GitHub Actions, CI/CD
GitHub Actions was integrated into all of our workflows, with actions
automatically triggered on certain events (PRs, pushes) and deployment. We build
any push to our main project_# (final_project) or project_#-dev
(final_project-dev) branches. Any pushes to a -dev branch gets automatically deployed to our self-hosted dev server (https://trek-dev.wyfx.ca), and pushes to a project branch get automatically deployed to our production EC2 instance at https://trek.wyfx.ca.


## Above and Beyond

## Next Steps

## Development Team (Group 4)

- **Jacob Zhu** [:octocat:](https://github.com/JacobZhu-zjc) [📧](mailto:jzhu46@student.ubc.ca) - "Too sleepy for my own good..."
- **Justin Lieu**  [:octocat: ](https://github.com/jlieu88) [📧](mailto:jlieu@student.ubc.ca) - "I love drinking coffee"
- **Kevin Xu**  [:octocat: ](https://github.com/lebeanshoe) [📧](mailto:kxu20@student.ubc.ca) - "I love cats and dogs"
- **Matthew Kang**  [:octocat:](https://github.com/kang-matthew) [📧](mailto:matt0410@students.cs.ubc.ca) - "I like software"
- **William Xiao** [:octocat:](https://github.com/Mooncey) [📧](mailto:munce@students.cs.ubc.ca) - "operating systems nerd"


## Course Team

<a href="https://www.ubc.ca/">
<img src="https://brand3.sites.olt.ubc.ca/files/2018/09/5NarrowLogo_ex_768.png" alt="Coast Capital Savings Logo" align="left" height="60" width="auto" />
</a> 

The project is facilitated and supported by the **CPSC 455** course offered by the Computer Science department of the **University of British Columbia**. The coruse is instructed by 	
**Ian McLean** and **Dr. Firas Moosvi**, and the Teaching Assistants for **Team Trek (Group 4)** are ...

## Repository Structure

Refer to the ***Trek Installation and Deployment Guide*** (to be written) on the Project Wiki for a detailed explanation of the repository structure.

```
.
├── CODE_OF_CONDUCT.md
├── LICENSE
├── README.md
├── frontend         🎨 Frontend directory
│   ├── ...
├── backend          🔙 Backend directory
│   ├── ...
├── database         🚜 Database Schema
│   ├── ...
├── tests            🧪 Tests
└── images
```

### Important Directories and Explanation

`frontend/` is where the front-end code is in.

`backend/` is where the back-end code is in.

`documentation/` is where all PDF documentations that are not in the project wiki are located in.

`database/` is where database scripts are in.

`backend/test/` and `frontend/test/` are where the tests are in.



## Images

<img src="images/455 Project - Mockup for UI 1.png" width="1200px">
<img src="images/455 Project - Mockup for UI 2.png" width="1200px">
<img src="images/455 Project - Mockup for UI 3.png" width="1200px">

## References

{Add your stuff here}



