# StudyNotion — React Auth & Routing Project

A front-end for **StudyNotion**, a made-up online coding-education platform, built with React 19, React Router 7 and Vite.

This is the first project of the *Intermediate React* weeks. It's a learning project, so there is no backend. The goal is to practise the main ideas behind a multi-page React app:

- client-side routing with React Router
- shared state passed down with props ("prop drilling")
- controlled forms with live validation
- conditional rendering based on login state
- reusable components and layout templates
- toast notifications and a responsive, themed UI

---

## Table of Contents

- [Project Intent](#project-intent)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Routes](#routes)
- [How Login State Works](#how-login-state-works)
- [Form Validation Rules](#form-validation-rules)
- [UI & Theme](#ui--theme)
- [Known Limitations](#known-limitations)
- [Possible Next Steps](#possible-next-steps)

---

## Project Intent

The app copies the flow a real learning platform would have:

1. A visitor lands on the **Home** page and can read **About** or **Contact**.
2. They **Register** (as a Student or an Instructor) or **Log In**.
3. Once they're logged in, the navbar changes. **Register / Log In** are replaced by **Profile / Log Out**, and the **Dashboard** and **Profile** pages unlock.
4. **Log Out** resets the state and sends the user back to Home.

All "authentication" happens in React state. It's there to show how a UI reacts to auth state. It doesn't actually secure anything.

### Concepts practised

| Concept | Where to look |
| --- | --- |
| `BrowserRouter`, `Routes`, `Route` | [src/main.jsx](src/main.jsx), [src/App.jsx](src/App.jsx) |
| `NavLink` / `Link` / `useNavigate` | [src/components/Navbar.jsx](src/components/Navbar.jsx), the form components |
| Lifting state up + prop drilling | `isLoggedIn` / `setIsloggedIn` in [src/App.jsx](src/App.jsx) → pages → `Template` → forms |
| Controlled inputs (one `formData` object + a single `changeHandler`) | [src/components/SignUpForm.jsx](src/components/SignUpForm.jsx), [src/components/LoginForm.jsx](src/components/LoginForm.jsx) |
| Validation that shows errors only after a field is "touched" | the `validate()`, `touched` and `showError()` pattern in every form |
| Reusable layout component | [src/components/Template.jsx](src/components/Template.jsx) (shared by Login and Sign Up) |
| Reusable UI component with `children` + `...rest` props | [src/components/Button.jsx](src/components/Button.jsx) |
| Conditional rendering / simple route protection | [src/pages/Dashboard.jsx](src/pages/Dashboard.jsx), [src/pages/Profile.jsx](src/pages/Profile.jsx) |
| Rendering lists with `.map()` and `key` | Home features, About stats, Dashboard courses |
| Toast notifications | `react-hot-toast` (`<Toaster />` in `App.jsx`) |

---

## Features

- **Responsive navbar** with active-link highlighting, a hamburger menu on mobile, and buttons that change with login state.
- **Sign Up form**
  - Student / Instructor account-type toggle
  - First name, last name, email, password and confirm password
  - Show/hide password toggles
  - A live **password-strength checklist** (8+ chars, uppercase, lowercase, number, special char)
  - A live "Passwords match ✓" message, or a mismatch error
- **Login form** with email + password validation and a show/hide password toggle.
- **Contact form** with name, email and message validation. It clears itself after a successful submit.
- **Dashboard** (logged-in only): stat cards and course progress bars.
- **Profile** (logged-in only): avatar initials, an account-type badge and personal details.
- **Home** and **About** marketing pages: hero section, feature cards and stats.
- **Toast feedback** for success and error on every form and on logout.

---

## Tech Stack

| Tool | Version | Purpose |
| --- | --- | --- |
| [React](https://react.dev) | 19 | UI library |
| [React Router DOM](https://reactrouter.com) | 7 | Client-side routing |
| [Vite](https://vite.dev) | 8 | Dev server and bundler |
| [react-hot-toast](https://react-hot-toast.com) | 2 | Toast notifications |
| [react-icons](https://react-icons.github.io/react-icons/) | 5 | Icons (Ant Design, Font Awesome, Heroicons sets) |
| ESLint | 10 | Linting (with the react-hooks and react-refresh plugins) |
| Plain CSS | — | One stylesheet per component/page, using CSS variables for the theme |

---

## Getting Started

**Prerequisites:** Node.js 20+ and npm.

```bash
# install dependencies
npm install

# start the dev server (http://localhost:5173)
npm run dev

# production build -> dist/
npm run build

# preview the production build
npm run preview

# lint the project
npm run lint
```

---

## Project Structure

```
.
├── index.html
├── public/                  # favicon and SVG icons
├── src/
│   ├── main.jsx             # entry point – wraps <App /> in <BrowserRouter>
│   ├── App.jsx              # holds isLoggedIn state, Navbar, Routes, Toaster
│   ├── assets/              # logo, login/register images, background
│   ├── components/
│   │   ├── Button.jsx       # reusable "retro" golden button
│   │   ├── Navbar.jsx       # top nav, mobile menu, auth-aware actions, logout
│   │   ├── Template.jsx     # two-column auth layout (text + form | images)
│   │   ├── LoginForm.jsx    # login form + validation
│   │   └── SignUpForm.jsx   # sign-up form + validation + password checklist
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Login.jsx        # Template with formType="login"
│   │   ├── SignUp.jsx       # Template with formType="signup"
│   │   ├── Dashboard.jsx    # protected
│   │   ├── Profile.jsx      # protected
│   │   └── Logout.jsx       # placeholder (route currently disabled)
│   └── styles/              # one CSS file per component/page + global index.css
├── vite.config.js
└── eslint.config.js
```

---

## Routes

| Path | Page | Access |
| --- | --- | --- |
| `/` | Home | Public |
| `/about` | About | Public |
| `/contact` | Contact | Public |
| `/signup` | Sign Up | Public |
| `/login` | Log In | Public |
| `/dashboard` | Dashboard | Logged in. Otherwise shows a "You are not logged in" message |
| `/profile` | Profile | Logged in. Otherwise shows a "You are not logged in" message |

Logging out is handled by a button in the Navbar, not by a route. The `/logout` route is commented out in `App.jsx`.

---

## How Login State Works

```
App  (useState: isLoggedIn, setIsloggedIn)
 ├── Navbar     ← isLoggedIn, setIsloggedIn   → swaps buttons, handles logout
 ├── SignUp     ← setIsloggedIn → Template → SignUpForm
 ├── Login      ← setIsloggedIn → Template → LoginForm
 ├── Dashboard  ← isLoggedIn                  → guard
 └── Profile    ← isLoggedIn                  → guard
```

- **Sign up / log in succeeds** → `setIsloggedIn(true)`, success toast, `navigate("/dashboard")`
- **Log out** → `setIsloggedIn(false)`, success toast, `navigate("/")`

The state is passed down through each layer as props. This is prop drilling, and it's done on purpose here so it can be compared later with the Context API or a state library.

---

## Form Validation Rules

Every form uses the same pattern:

1. `validate(formData)` runs on each render and returns an `errors` object. An empty object means the form is valid.
2. `onBlur` marks a field as **touched**. Errors only show for touched fields.
3. On submit, every field is marked touched. If there are errors, the first one is shown as a toast and the submit stops.

### Sign Up

| Field | Rules |
| --- | --- |
| First name | Required, at least 2 characters, letters only (spaces, `'` and `-` allowed between words) |
| Last name | Required, letters only (same pattern) |
| Email | Required, must match `name@domain.tld` |
| Password | Required, 8+ chars, at least one uppercase, one lowercase, one number and one special character, no spaces |
| Confirm password | Required, must match the password (checked live while typing) |

### Log In

| Field | Rules |
| --- | --- |
| Email | Required, valid format |
| Password | Required, 8+ characters |

### Contact

| Field | Rules |
| --- | --- |
| Name | Required |
| Email | Required, valid format |
| Message | At least 10 characters |

---

## UI & Theme

- **Dark black + golden theme**, defined as CSS variables in [src/styles/index.css](src/styles/index.css) (`--bg`, `--accent`, `--gold-gradient`, `--error`, …).
- **Fonts:** *Inter* for body text and *BBH Bogle* for the retro buttons (both from Google Fonts).
- **Retro button** ([src/styles/Button.css](src/styles/Button.css)): golden gradient, thick dark-brown border, an offset shadow that "presses in" on click, and a dashed focus outline for keyboard users.
- **Responsive breakpoints** at about 1024px, 900px, 768px, 520px and 480px. The navbar becomes a hamburger menu, and the auth template stacks into a single column.

---

## Known Limitations

This is a learning project, so some things are left out on purpose or not finished yet:

- **No backend or persistence.** Login state lives in `useState`, so refreshing the page logs you out. No credentials are checked: any valid-looking email and password will log in.
- **Profile shows dummy data** ("John Doe"), not the details entered at sign up. The sign-up data is only logged to the console.
- **Dashboard stats and courses are hard-coded.**
- **The "Forgot Password" link** in the login form has no destination yet.
- **`Logout.jsx`** is a placeholder and its route is disabled.
- **Debug `console.log` calls** are still in `Button` (runs on every render) and in the submit and logout handlers.
- **The page `<title>`** in `index.html` is still the folder name.

---

## Possible Next Steps

- Replace prop drilling with **React Context** (an `AuthContext`) or a state library.
- Save login state and user data in `localStorage` so it survives a refresh.
- Store the sign-up data and show it on the Profile page.
- Add a reusable `<ProtectedRoute>` wrapper that redirects with `<Navigate to="/login" />` instead of checking login inside each page.
- Add a 404 / catch-all route (`path="*"`).
- Move the repeated validation logic into a custom hook (e.g. `useForm`).
- Connect to a real auth API (or a mock one such as JSON Server).
- Remove the debug logs and set a proper page title and favicon.
