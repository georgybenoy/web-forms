# Web Forms – Working with User Data

A responsive registration form built with HTML5, CSS3, and Vanilla JavaScript.

## Form Controls

- Full Name (`text`, required)
- Email Address (`email`, required)
- Phone Number (`tel`, required, 7–15 digits)
- Password (`password`, required, min 8 characters, visibility toggle & strength bar)
- Date of Birth (`date`)
- Gender (`radio`)
- Interests (`checkbox`)
- Country (`select`)
- Website (`url`)
- Age (`number`, `13`–`120`)
- Profile Color (`color`)
- Preferred Contact Time (`time`)
- About Me (`textarea`, 300-character limit)
- Terms and Conditions (`checkbox`, required)

## Files

```text
web-forms/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Run Locally

```bash
git clone https://github.com/georgybenoy/web-forms.git
cd web-forms
python -m http.server 8080
```

Open `http://localhost:8080` in a browser (or open `index.html` directly).
