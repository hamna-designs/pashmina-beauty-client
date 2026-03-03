Clicking “Book This Treatment” on /services/:id should route into the booking flow, but the workflow changes based on auth state.

✅ Workflow option A: User is already logged in

User clicks “Book This Treatment”

System checks isAuthenticated === true

Navigate to: /booking/:serviceId

Booking page loads with the selected service pre-filled:

name, duration, price, description

User completes booking steps:

pick date → pick time → enter/confirm contact info → optional notes → review deposit/cancellation → confirm

On success:

show success screen + confirmation details

optionally auto-add to Dashboard → My Appointments

✅ Workflow option B: User is NOT logged in (Quick auth modal)

User clicks “Book This Treatment”

System checks isAuthenticated === false

Open a quick modal (not a full page redirect)

Title: “Sign in to book your appointment”

Tabs: Login | Sign Up

Minimal, fast, 1-minute flow

User completes:

Login: phone/email + password (or phone OTP if your system uses OTP)

Signup: name + email + phone + password + terms checkbox

If OTP is required:

within the same modal, switch to OTP input step (6 digits)

allow resend, countdown timer

After successful auth:

close modal

auto-continue booking by navigating to: /booking/:serviceId

preserve intent with a stored redirect value:

redirectAfterAuth = /booking/:serviceId

Key UX rules (recommended)

Never lose the user’s place: don’t send them away to /signup unless they choose “open full page”.

Always store the service intent:

pendingServiceId

redirectAfterAuth

If user closes modal, stay on the Service Detail page (no navigation).

Modal content spec (quick + premium)

Login tab

Phone or Email

Password

“Forgot password?”

Primary button: “Continue”

Secondary: “Continue with OTP instead” (optional)

Signup tab

Name

Email

Phone

Password

Terms checkbox

Primary button: “Create account”

After submit → OTP step (if enabled)

OTP step

6 digit boxes

Resend code

“Change phone number”

Auto-verify on complete