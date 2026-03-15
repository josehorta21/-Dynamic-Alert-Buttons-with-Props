# Dynamic Alert Buttons with Props – React Assignment

## Overview
This project is a React application built with **Vite** that demonstrates how to dynamically render multiple components using an array of data and the JavaScript `.map()` function.

The application includes a **Toolbar component** that generates several **AlertButton components** dynamically based on an array of button objects. Each button receives data through props and triggers a browser alert when clicked.

---

## Objective

The purpose of this assignment is to practice:

- Rendering components dynamically using the **JavaScript `.map()` function**
- Passing **object properties as props** to child components
- Using the **children prop** to display dynamic content
- Understanding the importance of the **key prop** when rendering lists in React

---

## Features

- Reusable `AlertButton` component
- Dynamic rendering of buttons from an array
- Unique alert messages for each button
- Button labels rendered using the `children` prop
- Proper use of the `key` prop when rendering lists

---

## Technologies Used

- React
- Vite
- JavaScript (JSX)
- CSS

---

## Project Structure


src/
│
├── App.jsx
├── AlertButton.jsx
├── Toolbar.jsx
├── main.jsx
└── index.css


---

## How to Run the Project

Clone the repository:

```bash
git clone https://github.com/josehorta21/-Dynamic-Alert-Buttons-with-Props.git

Navigate into the project folder:

cd dynamic-toolbar-assignment

Install dependencies:

npm install

Start the development server:

npm run dev

The project will usually run at:

http://localhost:5173
Test Cases
Normal Cases

Test Case 1

Click the Download File button

Expected Result:

Downloading!

Test Case 2

Click the Share Document button

Expected Result:

Sharing!

Test Case 3

Click the Save Changes button

Expected Result:

Saving changes!
Edge Cases

Edge Case 1

Click the Upload Image button multiple times

Expected Result:
The alert consistently displays the correct message each time.

Edge Case 2

Alternate clicking between different buttons

Expected Result:
Each button displays its own unique alert message.

Edge Case 3

Verify that the button labels are rendered dynamically using the children prop, while the alert text comes from the message prop.

Description

This project demonstrates a scalable React pattern where user interface elements are generated dynamically from a data structure. By using .map(), props, and the key prop, React can efficiently render multiple components from a data array.