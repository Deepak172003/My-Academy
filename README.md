# MyAcademy – Frontend (React + Vite)

Frontend only. Backend is built separately; all data access lives in `src/api/client.js`.

## Run
```
npm install
cp .env.example .env     # VITE_USE_MOCK=true runs with sample data, no backend needed
npm run dev              # http://localhost:3000
npm run build
```

## Structure
- `src/App.jsx` – layout (Navbar, routes, Footer); `/portal` is student-only, `/admin` is admin-only
- `src/components/Navbar.jsx`, `Footer.jsx` – the header and footer (one file each)
- `src/pages/` – one file per page: Home, Courses, Results, Admissions, About, News, Contact, Legal, AccountDeletion, Login, Portal, Admin
- `src/components/` – shared pieces: `BannerSlider.jsx`, `HomeSections.jsx` (Home page sections), `Ui.jsx` (forms, loaders, route guard)
- `public/images/` – (placeholder photos: some are watermarked iStock previews, replace before launch)  photos the Home page looks for (hero, centre banner, city tiles); see its README.txt. `public/students/` – student photos
- `src/config/site.js` – institute name, phone, email, address, social links (change once, used everywhere); `app.enabled` turns the app-download section on or off
- `src/api/` – `client.js` (endpoints), `mock.js` (sample responses = expected JSON shapes), `useApi.js`
- `src/context/AuthContext.jsx` – login state, token in localStorage

## Connecting the backend
Set `VITE_USE_MOCK=false` and `VITE_API_URL`. Requests send `Authorization: Bearer <token>`. Errors: non-2xx with `{ "message": "..." }`.

| Method | Path | Returns (see mock.js) |
|---|---|---|
| GET | /youtube-channels | `{id,name,subs,url,theme}` |
| GET | /testimonials | `{id,name,result,category,photo,quote}`; `photo` is an image URL, e.g. /students/aarav-sharma.jpg (see public/students/README.txt) |
| GET | /home/highlights, /centres, /resources | highlights `{value,label,theme}`; centres `{id,city,name,address,phone}`; resources `{id,title,text,theme}` |
| GET | /home/stats, /categories | arrays: stats `{value,label}`; categories `{id,name,blurb,levels:[[label,slug]]}` |
| GET | /courses (each has `category`: neet, jee, foundation, boards), /results, /news, /banners | arrays (banner: id, tag, title, text, cta, link, image, student, theme; `student` = cut-out PNG shown on the right) |
| POST | /enquiries | `{ message }` (JSON: name, phone, message — sent as FormData) |
| POST | /applications | `{ message }` (multipart: name, phone, email, course, documents[]) |
| POST | /auth/login | `{ token, user:{name, role:"student"|"admin"} }` |
| GET | /student/dashboard, /notifications, /tests, /materials, /performance, /account | see mock.js |
| GET | /admin/stats | `{ students, faculty, batches, feesThisMonth }` |

Note: enquiries and login are posted as FormData/JSON per `client.js`; adjust there if the API expects otherwise.

## Theme
Colours come from the logo: red `#b31720`, black and white. Change them once in `:root` at the top of `src/index.css` (`--brand`, `--ink`, `--paper`).

## Courses, admission and payment
- `/courses` – JEE/NEET (tabs), Foundation, Boards, fee table, FAQs. All data comes from `GET /courses` (see `src/api/mock.js` for the shape: id, category, level, name, summary, duration, batch, fee, seats, subjects, features, board, installments, brochure).
- `/admissions?plan=<id>` – 4-step form (course, details, payment, done). Course pages link here with the chosen plan.
- **Payment (backend team):**
  1. `POST /payments/orders` (multipart: studentName, dob, studentClass, school, parentName, phone, email, city, scholarshipCode, planId, option = `full` or `inst`, amount, documents[]) → `{ orderId, applicationId, amount, currency, paymentUrl }`. The app opens `paymentUrl` (the gateway's hosted page).
  2. The gateway must send the student back to `/payment/status?orderId=<orderId>`.
  3. `GET /payments/orders/:orderId` → `{ orderId, applicationId, status: "paid"|"pending"|"failed", amount, receiptNo, paidAt, planName, studentName }`. Confirm the payment on the server (webhook), never trust the browser.
  In mock mode (`VITE_USE_MOCK=true`) a demo payment screen is shown and no money moves.

## Results, success stories and legal pages
- `/results` – Top rankers (`GET /results`), Results analysis (`GET /results/analysis`: stats, byExam, byYear, placement) and Success stories (`GET /results/stories`: id, name, result, category, photo, story, video, thumb). `video` is a YouTube link or an .mp4 path.
- `/legal/terms`, `/legal/privacy`, `/legal/payment-terms`, `/legal/refund-cancellation`, `/legal/disclaimer`, `/legal/public-notice` – text is in `src/content/legal.js`. Highlighted `[[...]]` parts must be filled in by the institute, and a lawyer should review the pages. Entity name, address, grievance officer and court city are in `src/config/site.js` under `legal`.
- Footer social icons come from `social` in `src/config/site.js` (set each `url`).

## Page banners and free resources
- Every main page starts with `src/components/PageBanner.jsx` (tag, title, text, buttons, photo, floating labels). Change the text in each page file; change the photo in `public/images/banners/`.
- `/free-resources` lists the free study material, books, boards and entrance exams. Edit the lists in `src/content/resources.js`. The footer links to it from Quick links.

## Admissions and About pages
- `/admissions` has four sections with a sticky menu: Apply online (the 4-step form and payment), Admission process, Scholarship exam (MARC, with a registration form: `POST /scholarship/register`) and Fee structure (the fee table with Pay now buttons). Links use `#apply`, `#process`, `#scholarship`, `#fees`.
- `/about` reads `GET /about` (see `about` in `src/api/mock.js`): stats, why, legacy (timeline), vision, mission, values, director (name, role, photo, message), method (5 steps) and media (newspaper clippings and videos). Items with `sample: true` show a yellow "Sample" badge: remove that field when real content is added. A media `video` can be a YouTube link or an .mp4 path; a newspaper `image` is a photo of the clipping.
