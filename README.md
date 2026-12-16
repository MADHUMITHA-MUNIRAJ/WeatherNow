# 🌤️ WeatherNow – Weather Forecast Application

## 📌 Project Description

WeatherNow is a responsive weather forecast web application developed using HTML, CSS, Bootstrap 5, and JavaScript.

It allows users to search for cities and view current weather information, including temperature, humidity, wind speed, and precipitation.

The application also includes user login, signup, password reset, favourite cities, and recently searched cities.

Weather information is retrieved using the Open-Meteo API.

## Live Demo

Visit the WeatherNow application:

https://madhumitha-muniraj.github.io/WeatherNow/

## 🚀 Technologies Used

- HTML5
- CSS3
- Bootstrap 5
- Bootstrap Icons
- JavaScript
- Open-Meteo Weather API
- Open-Meteo Geocoding API
- Local Storage
- Session Storage

## ✨ Features

### 1. User Authentication
- User registration (Sign Up).
- User login.
- Remember Me option.
- Show and hide password.
- Forgot password and password reset.
- Login protection for the weather page.
- Logout functionality.

### 2. Weather Search
- Search weather by city name.
- Get city suggestions while typing.
- Display current temperature.
- Display weather conditions.
- Show feels-like temperature.
- Display humidity.
- Display wind speed.
- Show current and daily precipitation.
- Display rain probability.

### 3. Favourite Cities
- Add cities to favourites.
- View saved favourite cities.
- Search and filter favourite cities.
- Remove cities from favourites.
- Quickly check weather for saved cities.

### 4. Recent Search History
- Automatically save searched cities.
- Display recently searched cities.
- Filter search history.
- Click a previous search to check the weather again.
- Store the latest five searched cities.

### 5. Responsive Design
- Responsive navigation bar.
- Bootstrap grid layout.
- Mobile-friendly design.
- Tablet and desktop support.
- Responsive weather cards and search section.

## 📁 Project Folder Structure

WeatherNow/
│
├── index.html
├── login.html
├── signup.html
├── forgot-password.html
├── README.md
│
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── login.css
│
└── js/
    ├── api.js
    ├── app.js
    ├── storage.js
    ├── login.js
    ├── signup.js
    └── forgot-password.js

## 🌐 API Used

### Open-Meteo API

**Weather API:**
https://api.open-meteo.com/

**Geocoding API:**
https://geocoding-api.open-meteo.com/



## ⚙️ How to Run the Project

1. Download or clone the project repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension if it is not already installed.
4. Right-click `login.html`.
5. Select **Open with Live Server**.
6. Create a new account using the Sign Up page.
7. Log in with your registered email and password.
8. Search for a city and explore the weather information.

**Note:** An internet connection is required to retrieve weather data and load Bootstrap resources from the CDN.

## 🧪 Testing

The following features can be tested:

- User registration and login.
- Invalid login details.
- Remember Me functionality.
- Password visibility.
- Forgot password functionality.
- City weather search.
- City suggestions.
- Favourite city management.
- Recent search history.
- Search filters.
- Logout functionality.
- Responsive layout on mobile, tablet, and desktop.

## 🔐 Data Storage

The application uses browser storage:

- **localStorage:** Stores registered demo users, favourite cities, and search history.
- **sessionStorage:** Stores temporary login information when Remember Me is not selected.

**Security Note:** This project uses browser-based demonstration authentication. Passwords are stored in plain text in localStorage. It is not suitable for real user accounts or production use.

## 🎯 Project Objective

The main objective of this project is to develop a responsive weather application and practise:

- HTML page structure.
- CSS styling and responsive design.
- Bootstrap components and grid system.
- JavaScript functions and DOM manipulation.
- Fetch API and asynchronous JavaScript.
- Working with external APIs.
- Form validation.
- Local Storage and Session Storage.
- Basic user authentication flow.

## Screenshots
![login page](screenshots/login-page.png)
![weather check](screenshots/weather-check.png)
![favourites](screenshots/favourite-history.png)

## 👩‍💻 Developer

**Project Name:** WeatherNow – Weather Forecast Application

**Developed Using:** HTML, CSS, Bootstrap 5, and JavaScript.



---

© 2026 WeatherNow. All Rights Reserved.