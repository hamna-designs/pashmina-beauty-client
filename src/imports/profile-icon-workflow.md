👤 PROFILE ICON — WORKFLOW & STRUCTURE

Location:

Top-right corner of Navbar

Rounded soft-glass icon button

Subtle glow hover

Shows:

User avatar (if logged in)

Default soft silhouette icon (if not logged in)

🔄 WORKFLOW
🟢 CASE 1 — User NOT Logged In
When clicking Profile Icon:

Open a Quick Auth Dropdown Panel (not full page redirect)

Dropdown includes:

Soft greeting: “Welcome to Pashmina”

Button: Sign In

Button: Create Account

Divider

Link: View Services

Link: Shop Products

If user selects:

Sign In → Open Login Modal

Create Account → Open Signup Modal

After successful authentication:

Close modal

Replace icon with user avatar

Dropdown now switches to logged-in state

🟣 CASE 2 — User IS Logged In

Clicking Profile Icon opens a Soft Glass Dropdown Menu

Top Section:

User avatar (rounded)

Name

Email (small, muted)

Soft separator

Main Menu Items:

1️⃣ Dashboard
→ Route: /dashboard

2️⃣ My Appointments
→ Route: /dashboard (Appointments tab active)

3️⃣ Orders
→ Route: /dashboard (Orders tab active)

4️⃣ Treatment Plan
→ Route: /dashboard (Treatment Plan tab active)

5️⃣ Notifications
→ Route: /dashboard (Notifications tab active)

Divider

6️⃣ Settings
→ /dashboard (Settings tab)

7️⃣ Logout
→ Confirm small inline modal:

“Are you sure you want to log out?”

Cancel / Logout

After logout:

Clear session

Redirect to Home

Profile icon returns to default state