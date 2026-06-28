# People Directory

A modern People Directory web application built with Vue 3 and Vite. This project demonstrates REST API integration, client-side routing, responsive UI design, and local data persistence using Local Storage.

## Overview

People Directory is a simple web application that allows users to browse a collection of people, view detailed profiles, search for users, and create new entries. User data is retrieved from a public REST API, while newly created records are stored locally in the browser to provide a seamless user experience.

## Features

* Browse a list of people
* Search users by name or email
* View detailed user information
* Create new user records
* Local persistence using Local Storage
* Responsive interface for desktop and mobile
* REST API integration
* Clean and modular Vue 3 architecture

## Tech Stack

* Vue 3
* Vue Router
* Vite
* JavaScript (ES6+)
* Fetch API
* Local Storage
* CSS3

## Project Structure

```text
src/
├── assets/
├── components/
├── router/
├── services/
├── views/
├── App.vue
└── main.js
```

## Installation

Clone the repository:

```bash
git clone https://github.com/ridhoputrr/people-directory-vue.git
```

Navigate to the project directory:

```bash
cd people-directory-vue
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build the project for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Data Source

This project uses a public REST API to retrieve user information. Since the API is intended for demonstration purposes, newly created users are stored locally using the browser's Local Storage to simulate persistent data.

## Learning Objectives

This project demonstrates:

* Component-based development with Vue 3
* Client-side routing using Vue Router
* RESTful API communication
* State management through reactive Composition API
* Browser Local Storage integration
* Responsive interface development
* Clean project organization and reusable components

## Future Improvements

* User editing functionality
* User deletion functionality
* Authentication and authorization
* Dark mode support
* Server-side database integration
* Pagination optimization
* Advanced filtering and sorting

## License

This project is created for educational purposes and personal portfolio development.
