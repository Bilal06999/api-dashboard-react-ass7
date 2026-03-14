# API Dashboard in React

## Project Overview

This project is a simple **React API Dashboard** that fetches user data from an external API and displays it in styled cards. The project demonstrates how to use **React Hooks** like `useState` and `useEffect` to handle data fetching, loading states, and errors.

The dashboard retrieves user information and displays details such as **Name, Email, Phone, Company, and City** in a clean card-based layout.

---

## Technologies Used

* React JS
* Axios
* CSS

---

## Features

* Fetch data from an external API using **Axios**
* Use **useEffect hook** for API calls
* Display user information in responsive **cards**
* Show **loading message** while data is being fetched
* Handle **error states** if the API request fails
* Styled UI with **CSS and hover effects**

---

## API Used

The project uses the free public API:

https://jsonplaceholder.typicode.com/users

This API provides sample user data for testing and development purposes.

---

## Project Structure

```
src/
│
├── index.js
├── App.js
├── ApiDashboard.js
└── ApiDashboard.css
```

---

## How It Works

1. When the component loads, the **useEffect hook** runs.
2. Axios sends a **GET request** to the API.
3. The returned data is stored using **useState**.
4. The user data is displayed inside **styled cards**.
5. If the request is still processing, a **loading message** appears.
6. If the request fails, an **error message** is shown.

---

## Learning Outcomes

* Understanding **React Hooks**
* Using **useEffect for lifecycle management**
* Integrating **APIs in React applications**
* Handling **loading and error states**
* Creating **responsive UI with CSS**

---

## Author

Student Assignment – React Hooks & API Integration
