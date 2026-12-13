# IRP LMS Web Development Assignment

This repository contains both parts of the practical assignment.

## Project structure

```text
irp-web-development-assignment/
├── part-a-responsive-ui/
│   ├── index.html
│   └── style.css
├── part-b-javascript/
│   └── bank.js
└── README.md
```

## Part A: Responsive IRP LMS home page

1. Open `part-a-responsive-ui/index.html` in Google Chrome.
2. Scroll the page and confirm the navigation bar stays at the top.
3. Open Developer Tools (`F12`) and enable the Device Toolbar.
4. Test desktop width (1200px or more), tablet widths, and mobile widths (375px/390px).
5. Confirm the five learning cards display in one row on wide desktop and stack vertically on mobile.

The page uses the official hosted IRP LMS logo and hero illustration URLs supplied in the assignment.

## Part B: JavaScript bank simulator

Run the script using Node.js:

```bash
node part-b-javascript/bank.js
```

The script demonstrates input validation, type coercion, `var`/`let`/`const`,
hoisting, the Temporal Dead Zone, function declaration/expression behavior,
and the asynchronous loop issue.

The timeout callbacks run after the synchronous logs. The expected loop output is:

```text
var loop: 3
var loop: 3
var loop: 3
let loop: 0
let loop: 1
let loop: 2
```

## GitHub submission

1. Create a public GitHub repository named `irp-web-development-assignment`.
2. Upload the contents of this folder, keeping the directory structure unchanged.
3. Open the repository in an incognito/private browser window to verify public access.
4. Submit the public repository URL.
