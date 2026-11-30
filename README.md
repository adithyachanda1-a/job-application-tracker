# Trackly – Job Application Tracker

Trackly is a React-based job application tracking dashboard that helps users organize and monitor their job search in one place.

Users can record job applications, track application status, store job descriptions and notes, and manage their applications through a simple dashboard.

## Features

- Add, edit, and delete job applications
- Track application status: Applied, Interview, Offer, and Rejected
- Search applications by company name or job role
- Filter applications by status
- Sort applications by date or company name
- Store job descriptions, job posting URLs, and personal notes
- View application details in a popup
- Dashboard statistics for applications, interviews, offers, and rejections
- Persistent data storage using browser localStorage
- Responsive user interface

## Tech Stack

- React
- JavaScript
- HTML5
- CSS3
- Vite
- Browser localStorage

## Getting Started

### Prerequisites

Install Node.js and npm.

### Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd job-application-tracker
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Project Structure

```text
job-application-tracker/
├── public/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── index.jsx
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## Data Storage

Trackly uses browser localStorage to save job application data.

Applications remain available after refreshing the page in the same browser. The data is stored locally and is not currently synchronized between devices or browsers.

## Future Improvements

- Backend integration
- User authentication
- Cloud database storage
- Job application reminders
- Application analytics and progress tracking

## Author

Developed as a personal frontend project to practice React, component-based development, state management, and browser storage.
