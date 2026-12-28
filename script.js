const PASS_MARK = 40;
const MAX_SUBJECTS = 10;
const form = document.getElementById("gradeForm");
const subjects = document.getElementById("subjects");
const errorBox = document.getElementById("error");
const result = document.getElementById("result");

// Add one row: subject name, marks and a remove button
function addSubject(name = "") {
  if (subjects.children.length >= MAX_SUBJECTS) {
    errorBox.textContent = "You can add at most " + MAX_SUBJECTS + " subjects.";
    return;
  }
  const row = document.createElement("div");
  row.className = "row";
  row.innerHTML =
    '<input class="subName" aria-label="Subject name" placeholder="Subject name">' +
    '<input class="subMarks" aria-label="Marks" type="number" min="0" max="100" placeholder="Marks">' +
    '<button type="button" class="secondary" aria-label="Remove subject">X</button>';
  row.querySelector(".subName").value = name;
  row.querySelector("button").addEventListener("click", () => {
    if (subjects.children.length === 1) {
      errorBox.textContent = "At least one subject is required.";
      return;
    }
    row.remove();
    result.hidden = true;
  });
  subjects.appendChild(row);
}

// Convert a percentage or subject mark into a letter grade
function getGrade(score) {
  if (score >= 90) return "A+";
  if (score >= 80) return "A";
  if (score >= 70) return "B";
  if (score >= 60) return "C";
  if (score >= 50) return "D";
  if (score >= PASS_MARK) return "E";
  return "F";
}

// Highlight a wrong field and return its error message
function markInvalid(input, message) {
  input.classList.add("invalid");
  return message;
}

// Check every field; return the list of error messages
function validate() {
  const errors = [];
  form.querySelectorAll("input").forEach(i => i.classList.remove("invalid"));

  const name = document.getElementById("studentName");
  if (!/^[A-Za-z][A-Za-z .'-]*$/.test(name.value.trim())) {
    errors.push(markInvalid(name, "Enter a valid name (letters only)."));
  }
  const roll = document.getElementById("rollNo");
  if (!/^[A-Za-z0-9\/-]+$/.test(roll.value.trim())) {
    errors.push(markInvalid(roll, "Enter a valid roll number."));
  }

  const seen = new Set();
  subjects.querySelectorAll(".row").forEach((row, index) => {
    const sub = row.querySelector(".subName");
    const marks = row.querySelector(".subMarks");
    const key = sub.value.trim().toLowerCase();
    if (key === "") {
      errors.push(markInvalid(sub, "Enter the name of subject " + (index + 1) + "."));
    } else if (seen.has(key)) {
      errors.push(markInvalid(sub, "Subject names must not repeat."));
    }
    seen.add(key);

    const value = Number(marks.value);
    if (marks.value === "" || value < 0 || value > 100) {
      errors.push(markInvalid(marks, "Marks of subject " + (index + 1) + " must be from 0 to 100."));
    }
  });
  return errors;
}

// Calculate and display the result
function showResult() {
  const rows = [...subjects.querySelectorAll(".row")].map(row => ({
    subject: row.querySelector(".subName").value.trim(),
    marks: Number(row.querySelector(".subMarks").value)
  }));
  const total = rows.reduce((sum, r) => sum + r.marks, 0);
  const percentage = total / rows.length;
  // A student must pass every subject to pass overall
  const passed = rows.every(r => r.marks >= PASS_MARK);

  document.getElementById("resultTitle").textContent =
    "Result of " + document.getElementById("studentName").value.trim() +
    " (" + document.getElementById("rollNo").value.trim() + ")";
  document.getElementById("total").textContent = +total.toFixed(2) + " / " + rows.length * 100;
  // Cut (not round) to 2 decimals so the shown value never crosses a grade limit
  document.getElementById("percentage").textContent =
    (Math.floor(percentage * 100 + 1e-9) / 100).toFixed(2) + "%";
  document.getElementById("grade").textContent = passed ? getGrade(percentage) : "F";

  const status = document.getElementById("status");
  status.textContent = passed ? "PASS" : "FAIL";
  status.className = passed ? "pass" : "fail";

  const body = document.getElementById("resultRows");
  body.innerHTML = "";
  rows.forEach(r => {
    const tr = body.insertRow();
    [r.subject, r.marks, getGrade(r.marks)].forEach(v => tr.insertCell().textContent = v);
  });
  result.hidden = false;
  result.scrollIntoView({ behavior: "smooth" });
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const errors = validate();
  errorBox.textContent = errors[0] || "";
  if (errors.length) {
    result.hidden = true;
  } else {
    showResult();
  }
});

// Hide an old result as soon as any input changes
form.addEventListener("input", () => { result.hidden = true; });

document.getElementById("addBtn").addEventListener("click", () => {
  errorBox.textContent = "";
  result.hidden = true;
  addSubject();
});

function resetForm() {
  form.reset();
  subjects.innerHTML = "";
  errorBox.textContent = "";
  result.hidden = true;
  ["Mathematics", "Physics", "Internet and Web Technology"].forEach(addSubject);
}

document.getElementById("resetBtn").addEventListener("click", resetForm);
resetForm();
