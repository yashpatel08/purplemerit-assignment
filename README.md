# Creators.app — Frontend Assignment (Purple Merit)

A responsive frontend implementation of the Creators.app flows: authentication, creator onboarding, availability management and 1:1 call bookings.

All data and API calls are mocked. No backend or environment variables are needed.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production build:

```bash
npm run build
npm start
```

## Routes

| Route | Description |
|---|---|
| `/` | Landing page with sign in / sign up modal and creator onboarding |
| `/bookings` | First-time intro, or the booking status dashboard after setup |
| `/bookings/availability` | Weekly hours, unavailable days and booking rules |

## Reviewer guide

### Test credentials

| What | Value |
|---|---|
| Existing account | `aanya@example.com` |
| Password for existing account | `Secret@123` |
| New account | Any other valid email, with a password like `Secret@123` |
| Mobile number | Any valid Indian number, e.g. `9876543210` |
| OTP | `123456` |
| Taken username | `aanya` |

### Demo switcher

Every dashboard page has a purple **Demo** tab on the right edge:

| Option | What it shows |
|---|---|
| First-time user | Bookings intro screen |
| Call in 2h 15m | Upcoming call with the join button locked |
| Call in 8 min | Join window open, plus the upcoming call notification |
| Call is live | Live call state, plus the call started notification |
| Availability & pricing | Opens `/bookings/availability` |

## Flows to test

### 1. Authentication

Click **Sign in** or **Join as a Creator** on `/`.

- **Existing user:** email → password → complete profile
- **New user:** email → create password → complete profile
- **Phone:** Use Mobile Number → Send Code → OTP → complete profile
- **Forgot password:** enter the existing email → Forgot password?

### 2. Creator onboarding

- Upload a PNG or JPG, crop and zoom it, then save
- Enter first name, last name and an available username
- Continue to the website preview and change the color or font
- Click **Skip to Dashboard** to open `/bookings`

### 3. Error and fallback states

| State | How to trigger |
|---|---|
| Invalid email | Enter `aanya.kapoor` and click Continue with Email |
| Weak password | Use a new email, type `weak123`, then click outside the input |
| Incorrect password | Use `aanya@example.com` with any other password |
| Incorrect OTP | Enter any code except `123456` |
| Missing profile photo | Fill in the profile without a photo and click Continue |
| Image too large | Pick a PNG or JPG over 5 MB |
| Upload failed | Pick an image with `fail` in the filename and click Save Photo. **Try Again** succeeds |
| Username taken | Add a photo, enter `aanya` as the username and click Continue |

### 4. Availability

Open `/bookings/availability`.

- Add a time slot with `+` (times already in use are disabled)
- Copy one day's hours to other days
- Add or remove unavailable days (select a range 5–6 days from today to see the booked call warning)
- Change booking rules or reset them to the recommended values
- Save to see the loading state and success toast
- Make a change, then click **← Bookings** or **Pricing** to see the unsaved changes modal

### 5. Bookings

Open `/bookings` and pick a call state from the **Demo** tab. Saving availability once also unlocks the dashboard.

- **View details** opens the fan request side panel
- **Accept** moves a request to Upcoming
- **Decline** opens the decline modal, followed by a refund toast with Undo
- **⋯** on an upcoming call reveals **Cancel all upcoming calls**, with Undo
- Call notifications appear on any dashboard page 10 minutes before the call and while it is live

## Project structure

```text
app/
├── layout.tsx
├── globals.css
├── page.tsx                          # landing page
└── (dashboard)/
    ├── layout.tsx                    # sidebar, call state, notifications, demo switcher
    └── bookings/
        ├── page.tsx                  # intro or dashboard
        └── availability/
            └── page.tsx
components/
├── landing/                          # Navbar, Hero
├── auth/                             # auth steps, profile, crop, website preview, mocks
└── dashboard/
    ├── Sidebar.tsx
    ├── DemoControls.tsx
    ├── availability/                 # weekly hours, copy, unavailable days, unsaved modal
    ├── bookings/                     # intro, dashboard, side panel, decline modal
    └── calls/                        # call state provider and notification
```

## Implementation notes

- Auth checks and upload behavior are mocked in `components/auth/mock.ts`.
- Availability and booking changes are held in client state and reset on reload.
- `localStorage` remembers that bookings setup is complete, and `sessionStorage` holds the mock call start time.
- The join window and notification lead time is set by `NOTIFY_BEFORE_MIN` in `components/dashboard/calls/CallContext.tsx`. The Figma file shows both 10 and 30 minutes; 10 is used here.
- `DemoControls.tsx` exists for review only and should be removed in production.
