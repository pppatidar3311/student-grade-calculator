# Student Grade Calculator

A browser-based app that turns subject marks into total, percentage, grade and pass/fail result. Built with HTML5, CSS3 and JavaScript. No server needed.

**IWT Assignment 2**
Name: Priyanshu Patidar
Roll no: 0818ES241053

## Features

- Add or remove subjects (1 to 10)
- Input validation with highlighted fields and error messages
- Total, percentage, overall grade, result and subject-wise table
- Reset button to clear the form
- Works on computers and phones

## How to run

1. Download or clone this repository.
2. Open `index.html` in any modern browser.

## How to use

1. Enter your name and roll number.
2. Enter marks out of 100 for each subject.
3. Click **Calculate result**.

## Grading rules

Percentage = total marks ÷ number of subjects. A student passes only with at least 40 in every subject. A failed student gets overall grade F.

| Marks or percentage | Grade |
|---|---|
| 90 to 100 | A+ |
| 80 to below 90 | A |
| 70 to below 80 | B |
| 60 to below 70 | C |
| 50 to below 60 | D |
| 40 to below 50 | E |
| Below 40 | F |

## Validation rules

| Field | Rule |
|---|---|
| Student name | Starts with a letter; letters, spaces, dot, apostrophe and hyphen only |
| Roll number | Letters, digits, hyphen and slash only |
| Subject name | Required and not repeated |
| Marks | Required, from 0 to 100 |

## Project structure

```
student-grade-calculator/
├── index.html   # page structure
├── style.css    # styling and responsive layout
├── script.js    # validation and calculation
└── README.md
```
