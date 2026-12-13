
# To-Do Application

A dynamic task management application built using **HTML, CSS, and JavaScript**.

## Overview

This project initially started as a JavaScript practice exercise to improve DOM manipulation, event handling, and dynamic element creation.

As development progressed, more functionality was introduced, and the project gradually evolved into a working task management application rather than remaining a collection of practice exercises.

It became an opportunity to apply multiple JavaScript concepts together to build an interactive application.


### Home Page
![Home Page](./Screenshots/home.png)

### Calendar
![Calendar](./Screenshots/calendar.png)

## Features

### 1. Task Management
- Add tasks with a name and deadline.
- Display tasks in their respective categories.
- Synchronize category tasks with the main task list.
- Mark tasks as completed using checkboxes.
- Move completed tasks to the Completed section.
- Move unchecked tasks back to Pending.
- Apply animations when completing tasks.

### 2. Task Filtering
- **Pending:** View tasks that have not been completed.
- **Completed:** View completed tasks.
- Toggle filters to return to the combined task view.

### 3. Category Management
- Create custom categories.
- Dynamically generate individual category pages.
- Navigate between categories using the sidebar.
- Delete categories with confirmation.
- Synchronize tasks between category pages and the main task list.

### 4. Calendar
- Dynamically generate the current month's calendar.
- Automatically calculate the number of days in each month.
- Align dates with their respective weekdays.
- Highlight the current date.
- Display category indicators on dates containing tasks.

### 5. Dynamic Interface
- Navigate between application sections without page reloads.
- Display a welcome screen when the application is empty.
- Dynamically create and remove HTML elements.
- Use CSS classes for visibility, completion states, and animations.

## JavaScript Concepts Practised

- DOM selection and manipulation.
- Dynamic element creation using `createElement()`.
- Event handling using `addEventListener()`.
- Event delegation.
- Event objects and event targets.
- Element traversal using `closest()` and `parentElement`.
- HTML data attributes using `dataset`.
- CSS class manipulation using `classList`.
- Array iteration using `forEach()`.
- Conditional statements and ternary operators.
- Date manipulation using the JavaScript `Date` object.
- Delayed execution using `setTimeout()`.
- Dynamic content updates using `textContent`.

## Project Structure

```text
03-todo-list/
│
├── index.html
├── style.css
└── script.js
```

## How to Run

1. Clone or download the repository.
2. Open the project folder in VS Code.
3. Open `index.html` in a browser.
4. Start creating categories and managing tasks.

No additional dependencies are required.

## Implementation Notes

The application uses client-side technologies and dynamically generated DOM elements to manage tasks and categories.

Task and category information is currently managed through JavaScript and the DOM. Backend integration and persistent database storage are not included in this version.

## Learning Outcome

This project marked a shift from practising individual JavaScript concepts to combining them into a functional application.

What began as a small exercise gradually expanded into a multi-feature task management system, providing practical experience with DOM manipulation, event delegation, dynamic rendering, date handling, and synchronization between different application views.
