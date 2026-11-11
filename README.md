# Football-Recruiting-App
A group project for Senior Design 1 and 2 at Central Michigan University for the CMU Football Team

This is a React website (built with Vite)


## What you need

- Node.js (version 20 or newer). Download it from https://nodejs.org
- Git


## First time setup

    git clone https://github.com/bigladtree/Football-Recruiting-App.git
    cd Football-Recruiting-App
    npm install


## Running it on your computer

    npm run dev

Then open http://localhost:5173 in your browser. The page updates on its own when you save a file.


## Seeing it on your phone while working on it

    npm run dev -- --host

It will print a "Network" link like http://192.168.1.25:5173. Open that link on your phone. Your phone has to be on the same Wi-Fi as your computer.


## Building it

    npm run build

This makes a dist folder with the finished website. You usually don't need to do this yourself since the hosting site builds it for you. You can test the built version with:

    npm run preview



## Project layout

- src/pages - one file for each page (Home, Account, Files, To-Do, Settings, Login)
- src/componets - shared parts like the header and bottom navbar
- src/App.jsx - the page routes
- public - images and files that get copied as-is


## Turning it into a real app later

If we ever need it in the App Store or Google Play, we can wrap this same code with Capacitor (https://capacitorjs.com) without rewriting the pages. That needs Xcode for iPhone and Android Studio for Android.
