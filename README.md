# Bridal Bliss – Wedding Planner Website

A responsive, multi-section website for **Bridal Bliss**, a wedding and commercial event planning studio in Gulshan, Dhaka. It showcases the studio's profile, skills, services, portfolio, education, testimonials and contact details, and adds client-side login, REST API calls and a CRUD planning checklist.

Built with plain **HTML5, CSS3 and JavaScript**. No frameworks, no build step.

## Features

- **Responsive layout** that adapts from desktop to mobile, with a collapsible menu below 1100px
- **Sticky navigation** with a Services dropdown; each service links to its own card
- **Sections:** Hero, Our Story, Services, Portfolio mosaic, Why Choose Us, About (profile, skills, education), Testimonials, Planner, Find Us (map and hours), Quote Request, Footer
- **Animated skill bars** that fill when scrolled into view
- **Multi-step quote form** with field validation and a REST POST request
- **Client-side authentication:** sign up, log in and log out from an icon in the menu
- **Planning checklist (CRUD):** add, edit, tick off and delete tasks, available after login
- **Accessibility basics:** semantic HTML, labels on every field, keyboard focus styles, `aria` attributes, reduced-motion support

## Project structure

```
bridal-bliss/
├── index.html      Page structure and content
├── style.css       All styling and responsive rules
├── script.js       Rendering, login, REST API calls, CRUD, form validation
├── README.md       This file
└── images/         Your photos (you add these)
```

## How to run

1. Put `index.html`, `style.css`, `script.js` and the `images` folder together in one folder.
2. Open `index.html` in a browser (Chrome, Edge, Firefox or Safari).

For the best result in VS Code, install the **Live Server** extension, right-click `index.html` and choose **Open with Live Server**.

An internet connection is needed for the Google Fonts, the map and the API requests. The rest works offline.

## Adding your photos

Create an `images` folder next to `index.html` and use these exact lowercase file names. A missing photo shows a dark gradient instead, so the site never looks broken.

| File | Used in |
|---|---|
| `hero.jpg` | Hero background |
| `story.jpg` | "A Wedding That Feels Entirely Yours" |
| `vision.jpg` | "From Vision to the Final Toast" |
| `cta.jpg` | "Begin With a Thoughtful Conversation" |
| `plan.jpg`, `venue.jpg`, `vendor.jpg`, `day.jpg`, `budget.jpg`, `reception.jpg`, `corporate.jpg` | Service cards |
| `g1.jpg` to `g8.jpg` | Portfolio mosaic |

Tips: use landscape photos for the service cards, keep each file under about 1 MB, and keep every photo the same type. If you use `.png`, change `.jpg` to `.png` in `script.js`.

## Customising the content

| What to change | Where |
|---|---|
| Services (name, photo name, description) | `services` list at the top of `script.js` |
| Skills and percentages | `skills` list in `script.js` |
| Portfolio captions and box widths | `gallery` list in `script.js` |
| Testimonials (name, role, city, quote) | `clients` list in `script.js` |
| Address, hours, phone, email | `index.html` (Find Us, Quote Request, Footer) |
| Education and certification | About section in `index.html` |
| Colours and fonts | `:root` variables at the top of `style.css` |

Each entry in the `services` list is `["Name", "photo-name", "Description"],`. Keep the comma at the end of every line.

## How the technical features work

### Authentication (client-side demo)
Accounts are stored in the browser's `localStorage`. Passwords are hashed with SHA-256 before saving, and the logged-in user is kept as a session value. The planning checklist is shown only to logged-in users.

> This is for learning only. Real authentication needs a server. Anyone with access to the browser can read `localStorage`, and accounts do not sync between devices.

### REST API
The site uses the free [JSONPlaceholder](https://jsonplaceholder.typicode.com) API:

| Action | Request |
|---|---|
| Send a quote request | `POST /posts` |
| Add a checklist task | `POST /todos` |
| Edit a task | `PUT /todos/:id` |
| Tick or untick a task | `PATCH /todos/:id` |
| Delete a task | `DELETE /todos/:id` |

JSONPlaceholder accepts these requests but **does not save any data**. To keep your tasks, the checklist is also stored per user in `localStorage`. To use your own backend, change the `API` constant at the top of `script.js`.

### Forms
The quote form has two steps. Step 1 checks name, phone, email and service. Step 2 checks the message. Errors appear under the field, and the Send button is disabled while the request is running.

## Browser support

Current versions of Chrome, Edge, Firefox and Safari. The login popup uses the HTML `<dialog>` element.

## Known limitations

- Login is a demo and is not secure for real customer data.
- Quote requests are sent to a test API, so no one receives them. Connect a real backend or a form service such as Formspree before going live.
- Testimonials, address, hours and education are placeholder content and must be replaced with real details.
- The map shows Gulshan Avenue in general. Replace the map link in `index.html` with your exact address.

## Technology

HTML5 · CSS3 (Grid, Flexbox, custom properties) · JavaScript (ES6+, Fetch API, `localStorage`, Web Crypto) · Google Fonts (Cormorant Garamond, Manrope) · VS Code

## Author

Add your name and course details here.
