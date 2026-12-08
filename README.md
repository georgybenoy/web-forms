# Web Forms – Working with User Data

A responsive, accessible registration form application built with **HTML5**, **CSS3**, and **Vanilla JavaScript** (no frameworks or external libraries) for the μLearn web development challenge.

## Features

- **14 HTML5 Form Controls**:
  1. Full Name (`type="text"`, required)
  2. Email Address (`type="email"`, required)
  3. Phone Number (`type="tel"`, required with digit & format validation)
  4. Password (`type="password"`, required, minimum 8 characters, strength meter & visibility toggle)
  5. Date of Birth (`type="date"`, bounded between `1900-01-01` and today)
  6. Gender (`type="radio"` pill group)
  7. Interests (`type="checkbox"` multi-select pill group)
  8. Country (`<select>` dropdown)
  9. Website / Portfolio (`type="url"` with protocol & domain validation)
  10. Age (`type="number"`, integer range `13`–`120`)
  11. Profile Color (`type="color"` with live hex badge & live profile card accent)
  12. Preferred Contact Time (`type="time"`)
  13. About Me (`<textarea>` with live `0 / 300` character counter)
  14. Terms and Conditions (`type="checkbox"`, required)
- **HTML5 + Custom JS Validation**: Uses native HTML5 attributes (`required`, `minlength`, `min`, `max`, `pattern`) synchronized with the Constraint Validation API (`validity`, `setCustomValidity`) and inline error messages.
- **Interactive UX**:
  - Live profile card preview & required-fields completion bar.
  - Password visibility toggle (`Show` / `Hide` with accessible `aria-pressed`).
  - Inline validation on blur/input, focus management on failed submit, and a full summary confirmation banner on valid submission followed by automatic form clearing.
  - Explicit **Reset Form** button that restores all fields and validation states.
- **Responsive Glassmorphism Design**: CSS Grid & Flexbox layout tailored for desktop, tablet, and mobile viewports, with `prefers-reduced-motion` support.

## Project Structure

```text
#cl-web-forms/
├── index.html   # Semantic HTML5 form structure
├── style.css    # Glassmorphism theme, responsive Grid/Flexbox, states
├── script.js    # Client-side validation, live preview, and submission flow
└── README.md    # Project documentation
```

## Running Locally

Open `index.html` directly in any modern browser, or serve the folder over a local static server:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.
