# Employee Registration Form

A structured web-based employee registration form built with HTML5, CSS3, 
and JavaScript as a course requirement for Web Development at the 
Polytechnic University of the Philippines, College of Engineering.

## Overview

This project demonstrates the practical application of HTML5 form elements, 
CSS3 styling, and JavaScript DOM manipulation through the construction of a 
functional employee registration system. The form collects employee 
information and displays it in a dynamically generated table — all without 
the use of any external frameworks or libraries.

## Technologies Used

| Technology | Purpose |
|------------|---------|
| HTML5 | Form structure, semantic elements, and input controls |
| CSS3 | Layout, styling, responsive design, and animations |
| JavaScript | Form handling, DOM manipulation, and table rendering |

## Project Structure
```
employee-registration-form/
├── index.html       # Main HTML document and form structure
├── style.css        # Stylesheet for layout and visual design
├── script.js        # JavaScript for form logic and table rendering
└── README.md        # Project documentation
```

## Features

- Structured registration form with full name, date of birth, email, 
  phone number, and complete address fields
- Client-side form validation using HTML5 input attributes
- Dynamically generated employee records table on form submission
- Individual row removal with a Remove button per employee
- Clear All button with confirmation prompt to reset the table
- Live employee count badge that updates on every registration
- Toast notification confirming each successful registration
- Smooth scroll to the table after submission
- Fully responsive layout for desktop and mobile viewports

## HTML Form Elements Demonstrated

- Text inputs for name and address fields
- Email input with built-in format validation
- Tel input with pattern attribute for phone number validation
- Date input for date of birth
- Required attributes for mandatory field enforcement
- Labels with for attributes for accessibility
- Submit button with event handling

## How It Works

1. Fill in all required fields in the registration form
2. Click **Register Employee** to submit
3. The employee's data appears as a new row in the table below
4. Use the **Remove** button on any row to delete an individual record
5. Use **Clear All** to reset the entire table

> Note: Registered data is stored in-memory and will be cleared upon 
> page refresh. Persistent storage would require a server-side backend.

## Course Information

- **Subject:** Web Development — HyperText Markup Language (HTML5)
- **Institution:** Polytechnic University of the Philippines
- **Program:** Bachelor of Science in Computer Engineering
- **Instructor:** Engr. Arlene B. Canlas

## Author

**Ghani Regina Gold B. San Luis**
Bachelor of Science in Computer Engineering
Polytechnic University of the Philippines
