# Construction Field Management App

Production-ready React application for construction teams to:

- log in with mock credentials,
- view and filter projects,
- submit Daily Progress Reports (DPR) with image previews and validation.

## Tech Stack

- React 19
- Vite 7
- React Router v6
- Tailwind CSS v4
- Fetch API
- ESLint

## Features

- Protected routing for authenticated pages
- Clean architecture with modular components and reusable utilities
- Login form with credential validation
- Project listing with status badges, search, and status filters
- DPR form with:
	- project selection,
	- date/weather/work details,
	- worker count validation,
	- image upload preview (1 to 3 images),
	- success toast and redirect flow
- Mobile-first responsive layout

## Mock Credentials

- Email: `test@test.com`
- Password: `123456`

## Folder Structure

```text
src/
	components/
		ImageUploadPreview.jsx
		PageHeader.jsx
		ProjectCard.jsx
		ProtectedRoute.jsx
		StatusBadge.jsx
		Toast.jsx
	constants/
		weatherOptions.js
	context/
		AuthProvider.jsx
		authContext.js
		useAuth.js
	data/
		projects.js
	pages/
		DPRForm.jsx
		Login.jsx
		Projects.jsx
	utils/
		validation.js
	App.jsx
	index.css
	main.jsx
```

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Open the local URL shown in terminal (usually `http://localhost:5173`).

## Scripts

- `npm run dev` - start dev server
- `npm run build` - create production build
- `npm run preview` - preview production build locally
- `npm run lint` - run ESLint checks
