// Sample data used while VITE_USE_MOCK=true. Shapes here = the API contract (see README).
const ok = { ok: true, message: 'Received. Our team will contact you within 24 hours.' };
const _orders = {};
export const mock = {
  ok: () => ok,
  // Demo payment flow (mock mode only). The real backend creates a gateway order and returns its paymentUrl.
  createOrder: (fd) => {
    const orderId = 'ORD' + Date.now().toString().slice(-8);
    const o = { orderId, applicationId: 'APP-2027-' + Math.floor(1000 + Math.random() * 9000), amount: Number(fd.get('amount')), currency: 'INR', paymentUrl: null };
    _orders[orderId] = { ...o, planId: fd.get('planId'), studentName: fd.get('studentName') };
    return o;
  },
  paymentStatus: (orderId) => {
    const o = _orders[orderId] || { orderId, amount: 0 };
    const plan = mock.courses().find((c) => c.id === o.planId);
    return { ...o, status: 'paid', receiptNo: 'RCPT-' + orderId.slice(-6), paidAt: new Date().toISOString(), planName: plan ? plan.name : 'Course' };
  },
  // SAMPLE programs and fees: replace with the institute's real details.
  courses: () => {
    const inst = [{ label: 'At admission', percent: 40 }, { label: 'After 3 months', percent: 30 }, { label: 'After 6 months', percent: 30 }];
    const exam = ['Live classes with doubt sessions', 'Weekly tests and a full-length test every month', 'Study material and practice papers', 'Student portal with marks and rank tracking'];
    const base = ['Concept-first teaching in small batches', 'Chapter tests and revision classes', 'Notes and practice questions', 'Regular parent updates'];
    const board = ['Chapter-wise revision classes', 'Sample papers and previous-year questions', 'Mock board tests', 'Weekly doubt clinics'];
    const bro = { jee: '/brochures/MyAcademy-IIT-JEE-Brochure.pdf', foundation: '/brochures/MyAcademy-Foundation-Class-8-10-Brochure.pdf', boards: '/brochures/MyAcademy-Board-Preparation-Brochure.pdf' };
    const mk = (id, category, level, name, summary, duration, batch, fee, seats, subjects, features, board_) => ({ id, category, level, name, summary, duration, batch, fee, seats, subjects, features, board: board_, installments: inst, brochure: bro[category] });
    const pcm = ['Physics', 'Chemistry', 'Maths'], sch = ['Maths', 'Science', 'Social Science', 'English'];
    return [
      mk('jee-11', 'jee', 'Class 11', 'IIT-JEE, Class 11', 'Build strong fundamentals for JEE Main and Advanced from the first day of Class 11.', '2-year program (Class 11 and 12)', 'Morning, Mon–Sat, 7:00 AM to 1:00 PM', 120000, '40 seats', pcm, exam),
      mk('jee-12', 'jee', 'Class 12', 'IIT-JEE, Class 12', 'Complete the syllabus, then practise at exam level for JEE Main and Advanced.', '1-year program', 'Morning, Mon–Sat, 7:00 AM to 1:00 PM', 120000, '40 seats', pcm, exam),
      mk('jee-d', 'jee', 'Dropper', 'IIT-JEE, Dropper batch', 'A focused one-year plan for students taking another attempt at JEE.', '1-year program', 'Full day, Mon–Sat, 8:00 AM to 4:00 PM', 135000, '30 seats', pcm, exam),
      mk('fd-8', 'foundation', 'Class 8', 'Foundation, Class 8', 'A strong base for Class 9 and 10, with Maths and Science in depth.', '1 year', 'Weekday evening, Mon–Fri, 4:00 PM to 6:00 PM', 36000, '30 seats', sch, base),
      mk('fd-9', 'foundation', 'Class 9', 'Foundation, Class 9', 'Prepare for boards and early competitive exams side by side.', '1 year', 'Weekday evening, Mon–Fri, 4:00 PM to 6:30 PM', 42000, '30 seats', sch, base),
      mk('fd-10', 'foundation', 'Class 10', 'Foundation, Class 10', 'Board-focused Foundation with a bridge to Class 11 Science.', '1 year', 'Weekday evening, Mon–Fri, 4:00 PM to 6:30 PM', 45000, '30 seats', sch, base),
      mk('cbse-10', 'boards', 'Class 10', 'CBSE Board, Class 10', 'Score well in the Class 10 board exam with focused revision and practice.', '1 year', 'Evening, Mon–Sat, 4:00 PM to 6:00 PM', 35000, '40 seats', sch, board, 'CBSE'),
      mk('cbse-12', 'boards', 'Class 12', 'CBSE Board, Class 12', 'Board preparation for Science students alongside their school studies.', '1 year', 'Evening, Mon–Sat, 4:00 PM to 6:30 PM', 40000, '40 seats', ['Physics', 'Chemistry', 'Maths or Biology', 'English'], board, 'CBSE'),
      mk('icse-10', 'boards', 'Class 10', 'ICSE Board, Class 10', 'Complete ICSE syllabus coverage with regular tests and doubt support.', '1 year', 'Evening, Mon–Sat, 4:00 PM to 6:00 PM', 38000, '30 seats', sch, board, 'ICSE'),
      mk('jac-10-12', 'boards', 'Class 10 and 12', 'JAC Board, Class 10 and 12', 'Preparation for the Jharkhand board exams in Class 10 and Class 12.', '1 year', 'Evening, Mon–Sat, 4:00 PM to 6:00 PM', 32000, '40 seats', ['Maths', 'Science', 'Social Science', 'English'], board, 'JAC'),
    ];
  },
  results: () => [
    { id: 1, student: 'Aarav Sharma', photo: '/students/aarav-sharma.jpg', exam: 'JEE Advanced 2026', rank: 'AIR 47', quote: 'Weekly tests showed me which chapters to fix.' },
    { id: 2, student: 'Rohit Singh', photo: '/students/rohit-singh.jpg', exam: 'JEE Main 2026', rank: 'AIR 389', quote: 'The study plan kept me consistent.' },
    { id: 3, student: 'Kunal Mahto', photo: '/students/kunal-mahto.jpg', exam: 'Class 10 CBSE', rank: '97.6%', quote: 'Small batches meant every doubt got answered.' },
    { id: 5, student: 'Neha Das', photo: '/students/neha-das.jpg', exam: 'Class 12 CBSE', rank: '98.2%', quote: 'Short notes before every test saved me.' },
  ],
  banners: () => [
    { id: 1, tag: 'Admissions open', title: 'Join the 2027 IIT-JEE batches', text: 'Limited seats in morning and evening batches.', cta: 'Apply now', link: '/admissions', student: '/images/banners/student-1.png', chips: ['Small batches', 'Weekly tests', 'Expert mentors'], theme: 'red' },
    { id: 2, tag: 'Admission test', title: 'MARC: take the challenge, be future ready', text: 'MyAcademy Admission and Readiness Challenge for Class 8 to 12 and droppers. Scholarships up to 100%*.', cta: 'Register for MARC', link: '/admissions', image: '/images/banners/bg-2.jpg', chips: ['3 hours', 'Class 8 to 12 and droppers', 'Date coming soon'], theme: 'dark' },
    { id: 3, tag: 'Our results', title: '1,850+ selections in IITs, NITs and engineering colleges', text: 'See the students behind the ranks.', cta: 'View results', link: '/results', image: '/images/banners/bg-3.jpg', chips: ['Live classes', 'Doubt solving'], theme: 'maroon' },
  ],
  // SAMPLE numbers: replace with the institute's real figures.
  homeStats: () => [
    { icon: 'live', value: 'Daily', label: 'Live interactive classes' },
    { icon: 'paper', value: '50,000+', label: 'Tests, sample papers and notes' },
    { icon: 'help', value: '24×7', label: 'Doubt-solving sessions' },
    { icon: 'badge', value: '1', label: 'Offline centre in Bokaro' },
  ],
  categories: () => [
    { id: 'jee', image: '/images/exams/jee.jpg', icon: 'atom', name: 'IIT JEE', blurb: 'Engineering entrance preparation', levels: [['Class 11', 'class-11'], ['Class 12', 'class-12'], ['Dropper', 'dropper']] },
    { id: 'foundation', image: '/images/exams/foundation.jpg', icon: 'pencil', name: 'Pre Foundation', blurb: 'Strong basics from Classes 8 to 10', levels: [] },
    { id: 'boards', image: '/images/exams/boards.jpg', icon: 'cap', name: 'School Boards', blurb: 'Board exam preparation', levels: [['CBSE', 'cbse'], ['ICSE', 'icse'], ['JAC Board', 'jac']] },
  ],
  // SAMPLE data below: replace with the institute's real figures, centres and files.
  highlights: () => [
    { value: '12,000+', label: 'Students taught', theme: 't1' },
    { value: '1,500+', label: 'Mock tests', theme: 't2' },
    { value: '3,000+', label: 'Video lectures', theme: 't3' },
    { value: '8,000+', label: 'Practice papers', theme: 't4' },
  ],
  centres: () => [
    { id: 1, city: 'Bokaro', name: 'MyAcademy, Bokaro (head office)', address: 'Sector 4, Bokaro Steel City 827004', phone: '+91 00000 00001', hours: 'Mon–Sat, 9:00 AM to 6:00 PM', highlights: ['Smart classrooms', 'Small batches', 'Weekly tests', 'Doubt desk'],
      image: '/images/centre.jpg', message: 'Come and see our classrooms, meet our faculty and sit in a free demo class before you decide.' },
  ],
  resources: () => [
    { id: 1, title: 'Reference books', icon: 'book', text: 'Concept-first books written by our faculty.', points: ['Solved examples', 'Chapter-wise practice', 'Exam-pattern questions'], theme: 't1' },
    { id: 2, title: 'NCERT solutions', icon: 'solutions', text: 'Clear answers for every chapter exercise.', points: ['Step-by-step solutions', 'Classes 8 to 12', 'Quick doubt checks'], theme: 't1' },
    { id: 3, title: 'Notes', icon: 'notes', text: 'Short chapter notes for quick revision.', points: ['Formula sheets', 'Mind maps', 'Last-day revision'], theme: 't1' },
  ],
  // SAMPLE testimonials: replace with real ones (written consent needed for names and photos).
  testimonials: () => [
    { id: 1, name: 'Aarav Sharma', result: 'JEE Advanced 2026 · AIR 47', category: 'IIT JEE', photo: '/students/aarav-sharma.jpg', quote: 'The weekly tests showed me exactly which chapters were weak. I fixed them one by one, and my confidence grew every month.' },
    { id: 3, name: 'Rohit Singh', result: 'JEE Main 2026 · AIR 389', category: 'IIT JEE', photo: '/students/rohit-singh.jpg', quote: 'My study plan kept me consistent. The small batch meant I was never lost in the crowd.' },
    { id: 4, name: 'Neha Das', result: 'Class 12 CBSE · 98.2%', category: 'School Boards', photo: '/students/neha-das.jpg', quote: 'Short notes before each test saved me so much time during board revision.' },
    { id: 5, name: 'Kunal Mahto', result: 'Class 10 CBSE · 97.6%', category: 'School Boards', photo: '/students/kunal-mahto.jpg', quote: 'Practice papers every week made the final exam feel familiar instead of scary.' },
  ],
  // SAMPLE channels: replace with the institute's real YouTube channels and subscriber counts.
  youtube: () => [
    { id: 1, name: 'MyAcademy', subs: '25K', url: '#', theme: 't1' },
    { id: 2, name: 'JEE with MyAcademy', subs: '12K', url: '#', theme: 't2' },
    { id: 4, name: 'Foundation Classes', subs: '6K', url: '#', theme: 't4' },
    { id: 5, name: 'Board Exam Help', subs: '8K', url: '#', theme: 't5' },
  ],
  // SAMPLE analysis and stories: replace with the institute's real figures, photos and video links.
  resultsAnalysis: () => ({
    stats: [{ value: '1,850+', label: 'Selections in 5 years', theme: 't1' }, { value: '48', label: 'Ranks in the top 500', theme: 't2' }, { value: '640', label: 'Board scores above 90%', theme: 't3' }, { value: '3,200+', label: 'Students taught', theme: 't4' }],
    byExam: [{ label: 'JEE Main', value: 780 }, { label: 'JEE Advanced', value: 250 }, { label: 'Boards (90%+)', value: 640 }],
    byYear: [{ year: '2022', jee: 100 }, { year: '2023', jee: 150 }, { year: '2024', jee: 200 }, { year: '2025', jee: 250 }, { year: '2026', jee: 330 }],
    placement: [{ label: 'IITs', value: 180 }, { label: 'NITs and IIITs', value: 420 }, { label: 'Other colleges', value: 430 }],
  }),
  // video = a YouTube link (https://www.youtube.com/watch?v=...) or a file such as /videos/story-1.mp4. Leave '' until the video is ready.
  successStories: () => [
    { id: 1, name: 'Aarav Sharma', result: 'JEE Advanced 2026 · AIR 47', category: 'IIT JEE', photo: '/students/aarav-sharma.jpg', video: '', thumb: '', story: 'Aarav joined in Class 11 with good marks but little exam practice. Weekly tests showed him which chapters were weak, and his mentor built a plan around them. By Class 12 he was finishing full-length tests with time to spare.' },
    { id: 3, name: 'Rohit Singh', result: 'JEE Main 2026 · AIR 389', category: 'IIT JEE', photo: '/students/rohit-singh.jpg', video: '', thumb: '', story: 'Rohit studied in a small batch where every doubt got answered the same day. A clear study plan and regular practice papers gave him the confidence to improve his rank in the last six months.' },
  ],
  // SAMPLE About page content: replace with the institute's real story, director message and media. Items with sample: true show a "Sample" badge.
  about: () => ({
    stats: [{ value: '2018', label: 'Established' }, { value: '3,200+', label: 'Students taught' }, { value: '1,850+', label: 'Selections' }, { value: '1', label: 'Centre in Bokaro' }],
    why: [
      { icon: 'users', title: 'Small batches', text: 'More attention for every student, and every doubt gets answered.' },
      { icon: 'book', title: 'Concept-first teaching', text: 'We build the basics first, then practise at exam level.' },
      { icon: 'paper', title: 'Weekly tests and analysis', text: 'Regular tests with honest feedback and a clear plan to improve.' },
      { icon: 'live', title: 'Student portal', text: 'Marks, rank, class alerts and study material in one place.' },
      { icon: 'help', title: 'Doubt solving', text: 'Doubt sessions with faculty, so no question is left behind.' },
      { icon: 'heart', title: 'Parent updates', text: 'Regular progress updates, so parents always know where their child stands.' },
    ],
    legacy: [
      { year: '2018', title: 'The first batch', text: 'MyAcademy begins in Bokaro with its first IIT-JEE batch.' },
      { year: '2020', title: 'Student portal', text: 'The student portal and weekly test series start.' },
      { year: '2022', title: 'New programs', text: 'Foundation and board preparation programs are added.' },
      { year: '2024', title: 'Closer guidance', text: 'A doubt-solving desk and parent progress updates begin.' },
      { year: '2026', title: 'MARC test', text: 'The MARC admission and scholarship test is launched.' },
    ],
    vision: 'To make strong coaching accessible to every serious student, so that talent and hard work, not background, decide who succeeds.',
    mission: ['Teach concepts clearly, in small batches, so every student understands.', 'Test often and give honest feedback, so students always know where they stand.', 'Guide every student with care, with mentors who track progress and keep parents informed.', 'Build discipline, curiosity and confidence along with marks.'],
    values: ['Honesty', 'Discipline', 'Curiosity', 'Care', 'Hard work'],
    director: { name: 'Director’s name', role: 'Founder and Director', photo: '/images/founder.jpg', message: ['Dear parents and students,', 'Every child can do well. What they need is clear teaching, regular practice and someone who believes in them. That is why we started MyAcademy, with small batches where no student is lost in the crowd.', 'We test often, explain mistakes and keep parents informed, so that effort turns into results. Marks matter, but so do discipline, honesty and confidence, and we work on all of them.', 'I invite you to visit our centre, meet our faculty and see how we teach. We will be glad to walk with you on this journey.'] },
    method: [
      { icon: 'book', title: 'Learn', text: 'Concept classes where every topic is built from the basics.' },
      { icon: 'pencil', title: 'Practise', text: 'Daily practice questions and assignments after every class.' },
      { icon: 'paper', title: 'Test', text: 'Weekly chapter tests and a full-length test every month.' },
      { icon: 'chart', title: 'Analyse', text: 'Marks, rank and weak chapters shown in the student portal.' },
      { icon: 'refresh', title: 'Improve', text: 'Doubt sessions, revision plans and mentor meetings close the gaps.' },
    ],
    media: [
      { id: 1, type: 'news', title: 'MyAcademy students shine in JEE Main results', source: 'Newspaper name', date: '2026-05-12', image: '', url: '', sample: true },
      { id: 2, type: 'news', title: 'Free demo classes held for Class 10 students in Bokaro', source: 'Newspaper name', date: '2026-03-02', image: '', url: '', sample: true },
      { id: 3, type: 'news', title: 'MARC scholarship test announced for 2027 session', source: 'Newspaper name', date: '2026-11-20', image: '', url: '', sample: true },
      { id: 4, type: 'video', title: 'Meet our faculty', source: 'MyAcademy on YouTube', video: '', thumb: '', sample: true },
      { id: 5, type: 'video', title: 'Founder interview', source: 'News channel', video: '', thumb: '', sample: true },
      { id: 6, type: 'video', title: 'Results celebration 2026', source: 'MyAcademy on YouTube', video: '', thumb: '', sample: true },
    ],
  }),
  notifications: () => [
    { id: 1, when: 'Today', text: 'Chemistry class moved to 9:00 AM' },
    { id: 2, when: 'Yesterday', text: 'Extra Maths class on Saturday, 3:00 PM' },
    { id: 3, when: '18 Nov', text: 'No class on Friday (holiday)' },
  ],
  tests: () => [
    { id: 1, name: 'Full test 3', date: '12 Nov', score: '214/300', rank: 1204 },
    { id: 2, name: 'Chapter test 6', date: '05 Nov', score: '68/90', rank: null },
    { id: 3, name: 'Mock test 2', date: '28 Oct', score: '196/300', rank: 1890 },
  ],
  performance: () => ({ subjects: [{ name: 'Physics', pct: 78 }, { name: 'Chemistry', pct: 64 }, { name: 'Maths', pct: 85 }], predictedRank: '900–1,400' }),

  // ---------- SAMPLE data for the news page, student portal and admin panel (kept in memory while the app runs) ----------
  login: (d) => {
    const admin = d.role === 'admin';
    return { token: 'demo-token', user: { name: admin ? 'Admin' : 'Rahul Verma', role: admin ? 'admin' : 'student' } };
  },
  enquiry: (fd) => {
    const o = fd instanceof FormData ? Object.fromEntries(fd) : fd;
    db.enquiries.unshift({ id: 'Q' + (db.seq++), name: o.name, phone: o.phone, message: o.message || o.course || '', source: o.source || 'Contact form', status: 'New', date: iso(0) });
    return ok;
  },
  registerTest: (fd) => {
    const o = Object.fromEntries(fd);
    db.enquiries.unshift({ id: 'Q' + (db.seq++), name: o.name, phone: o.phone, message: `MARC test, ${o.studentClass}, ${o.city}`, source: 'Scholarship test', status: 'New', date: iso(0) });
    return ok;
  },
  news: () => [...db.news].sort((a, b) => b.date.localeCompare(a.date)),
  addNews: (d) => { const n = { id: 'N' + (db.seq++), type: d.type, title: d.title, text: d.text, date: d.date || iso(0), important: d.important === 'yes', place: d.place || '', link: '' }; db.news.push(n); return n; },
  deleteNews: (id) => { db.news = db.news.filter((n) => n.id !== id); return { ok: true }; },
  examDates: () => ({
    asOf: 'December 2026',
    items: [
      { id: 1, exam: 'JEE Main 2027, Session 1', date: '20, 21, 22, 23, 24 and 28 January 2027', status: 'Confirmed', note: 'Computer-based test. Registration was open from 24 October to 22 November 2026.', link: 'https://jeemain.nta.nic.in' },
      { id: 2, exam: 'JEE Main 2027, Session 2', date: 'April 2027', status: 'Expected', note: 'NTA will announce the exact dates.', link: 'https://jeemain.nta.nic.in' },
      { id: 4, exam: 'MARC admission test (MyAcademy)', date: 'To be announced', status: 'Coming soon', note: 'For Class 8 to 12 and droppers. 3 hours. Scholarships up to 100%*.', link: '/admissions#scholarship' },
    ],
  }),
  dashboard: () => ({
    student: { name: 'Rahul Verma', id: 'S1001', batch: 'JEE Class 12, Morning' },
    stats: [{ label: 'Courses enrolled', value: '2', icon: 'cap' }, { label: 'Classes this week', value: '11', icon: 'live' }, { label: 'Tests taken', value: '6', icon: 'paper' }, { label: 'Attendance', value: '92%', icon: 'check' }],
    courses: [
      { id: 'jee-12', name: 'IIT-JEE, Class 12', batch: 'Morning, Mon–Sat, 7:00 AM to 1:00 PM', faculty: 'Dr. A. Kumar and team', progress: 68, next: 'Full test 4 on 18 Dec' },
      { id: 'cbse-12', name: 'CBSE Board, Class 12', batch: 'Evening, Mon–Sat, 4:00 PM to 6:30 PM', faculty: 'S. Mishra and team', progress: 52, next: 'Mock board test on 22 Dec' },
    ],
    upcoming: [
      { id: 1, day: 'Today', time: '4:00 PM', subject: 'Chemistry', topic: 'Chemical bonding', teacher: 'S. Mishra', room: '204', kind: 'Class' },
      { id: 2, day: 'Tomorrow', time: '7:00 AM', subject: 'Physics', topic: 'Rotational motion', teacher: 'Dr. A. Kumar', room: '204', kind: 'Class' },
      { id: 3, day: 'Tomorrow', time: '10:30 AM', subject: 'Maths', topic: 'Definite integrals', teacher: 'R. Prasad', room: '204', kind: 'Class' },
      { id: 4, day: 'Sat, 18 Dec', time: '8:00 AM', subject: 'All subjects', topic: 'Full test 4', teacher: '', room: 'Test hall', kind: 'Test' },
    ],
    activity: [
      { id: 1, icon: 'paper', text: 'Completed Chapter test 6 (68/90)', when: 'Yesterday' },
      { id: 2, icon: 'notes', text: 'New notes added: Thermodynamics', when: '2 days ago' },
      { id: 3, icon: 'wallet', text: 'Instalment 2 paid (₹36,000)', when: '1 week ago' },
      { id: 4, icon: 'check', text: 'Attended Physics: Electrostatics', when: '1 week ago' },
      { id: 5, icon: 'chart', text: 'Rank updated after Full test 3: 1,204', when: '2 weeks ago' },
    ],
  }),
  materials: () => ({
    notes: [
      { id: 1, title: 'Thermodynamics: complete notes', subject: 'Physics', chapter: 'Thermodynamics', size: '2.4 MB', date: '2026-12-01', url: '#' },
      { id: 2, title: 'Rotational motion: formula sheet', subject: 'Physics', chapter: 'Rotational motion', size: '640 KB', date: '2026-11-24', url: '#' },
      { id: 3, title: 'Chemical bonding: short notes', subject: 'Chemistry', chapter: 'Chemical bonding', size: '1.8 MB', date: '2026-11-28', url: '#' },
      { id: 4, title: 'Organic chemistry: reaction map', subject: 'Chemistry', chapter: 'Organic basics', size: '3.1 MB', date: '2026-11-10', url: '#' },
      { id: 5, title: 'Definite integrals: notes and examples', subject: 'Maths', chapter: 'Integrals', size: '1.2 MB', date: '2026-11-30', url: '#' },
      { id: 6, title: 'Coordinate geometry: revision sheet', subject: 'Maths', chapter: 'Conic sections', size: '980 KB', date: '2026-11-05', url: '#' },
    ],
    papers: [
      { id: 1, title: 'JEE Main 2026, Session 1 (all shifts)', exam: 'JEE Main', year: 2026, url: '#' },
      { id: 2, title: 'JEE Main 2025, Session 1 and 2', exam: 'JEE Main', year: 2025, url: '#' },
      { id: 3, title: 'JEE Advanced 2025, Paper 1 and 2', exam: 'JEE Advanced', year: 2025, url: '#' },
      { id: 4, title: 'CBSE Class 12 Physics 2025', exam: 'CBSE', year: 2025, url: '#' },
      { id: 5, title: 'CBSE Class 12 Chemistry 2025', exam: 'CBSE', year: 2025, url: '#' },
      { id: 6, title: 'CBSE Class 12 Maths 2025', exam: 'CBSE', year: 2025, url: '#' },
    ],
    books: [
      { id: 1, title: 'Concepts of Physics (Vol. 1 and 2)', author: 'H. C. Verma', subject: 'Physics', note: 'Best for building concepts in mechanics, waves and electricity.' },
      { id: 2, title: 'NCERT Chemistry, Class 11 and 12', author: 'NCERT', subject: 'Chemistry', note: 'Read every line before you start problem solving.' },
      { id: 3, title: 'Organic Chemistry', author: 'M. S. Chouhan', subject: 'Chemistry', note: 'Practice questions after each reaction type.' },
      { id: 4, title: 'Mathematics for JEE', author: 'Faculty notes', subject: 'Maths', note: 'Chapter-wise questions, easy to hard.' },
    ],
  }),
  account: () => {
    const f = db.fee;
    return {
      profile: { name: 'Rahul Verma', id: 'S1001', batch: 'JEE Class 12, Morning', course: 'IIT-JEE, Class 12', email: 'rahul@example.com', phone: '98765 43210', parent: 'Suresh Verma', city: 'Bokaro', dob: '2008-06-14', joined: '10 April 2026' },
      fees: { total: f.reduce((a, x) => a + x.amount, 0), paid: f.filter((x) => x.status === 'Paid').reduce((a, x) => a + x.amount, 0), due: f.filter((x) => x.status !== 'Paid').reduce((a, x) => a + x.amount, 0), instalments: f },
    };
  },
  payInstalment: (d) => { const x = db.fee.find((i) => i.id === d.id); if (x) { x.status = 'Paid'; x.receipt = 'RCPT-' + (7000 + db.seq++); } return { ok: true, paymentUrl: null }; },

  // ----- admin -----
  adminDashboard: () => {
    const fees = db.enrollments.reduce((a, e) => a + e.fee, 0), paid = db.enrollments.reduce((a, e) => a + e.paid, 0);
    return {
      stats: [
        { label: 'Students', value: String(db.students.length), icon: 'users', to: '/admin/students' },
        { label: 'Faculty', value: String(db.faculty.length), icon: 'cap', to: '/admin/faculty' },
        { label: 'Active batches', value: String(db.batches.length), icon: 'clipboard', to: '/admin/batches' },
        { label: 'Fees collected', value: inr(paid), icon: 'wallet', to: '/admin/fees' },
        { label: 'Fees pending', value: inr(fees - paid), icon: 'bell', to: '/admin/fees' },
        { label: 'New enquiries', value: String(db.enquiries.filter((q) => q.status === 'New').length), icon: 'mail', to: '/admin/enquiries' },
      ],
      trend: [{ m: 'Jul', v: 14 }, { m: 'Aug', v: 22 }, { m: 'Sep', v: 9 }, { m: 'Oct', v: 11 }, { m: 'Nov', v: 16 }, { m: 'Dec', v: db.enrollments.length }],
      collection: [{ m: 'Jul', v: 6.2 }, { m: 'Aug', v: 8.9 }, { m: 'Sep', v: 5.1 }, { m: 'Oct', v: 6.8 }, { m: 'Nov', v: 8.4 }, { m: 'Dec', v: Math.round(paid / 10000) / 10 }],
      recent: [...db.enrollments].reverse().slice(0, 5).map(enr),
      enquiries: db.enquiries.filter((q) => q.status === 'New').slice(0, 4),
    };
  },
  adminStudents: () => db.students.map(stu),
  addStudent: (d) => { const s = { id: 'S' + (1000 + db.seq++), name: d.name, phone: d.phone, email: d.email || '', class: d.studentClass || '', city: d.city || '', parent: d.parent || '', status: 'Active', joined: iso(0) }; db.students.push(s); return s; },
  updateStudent: (d) => { const s = db.students.find((x) => x.id === d.id); if (s) s.status = d.status; return s; },
  deleteStudent: (id) => { db.students = db.students.filter((s) => s.id !== id); db.enrollments = db.enrollments.filter((e) => e.studentId !== id); return { ok: true }; },
  adminEnrollments: () => db.enrollments.map(enr),
  addEnrollment: (d) => {
    const plan = mock.courses().find((p) => p.id === d.planId); const paid = d.option === 'full' ? plan.fee : Math.round(plan.fee * 0.4);
    const e = { id: 'E' + (db.seq++), studentId: d.studentId, planId: d.planId, batchId: d.batchId, date: iso(0), fee: plan.fee, paid };
    db.enrollments.push(e); const b = db.batches.find((x) => x.id === d.batchId); if (b) b.filled += 1;
    db.payments.unshift({ id: 'P' + (db.seq++), studentId: d.studentId, amount: paid, date: iso(0), mode: 'Cash', status: 'Paid', receipt: 'RCPT-' + (8000 + db.seq) });
    return e;
  },
  adminFaculty: () => db.faculty,
  addFaculty: (d) => { const f = { id: 'F' + (db.seq++), name: d.name, subject: d.subject, qualification: d.qualification || '', experience: d.experience || '', phone: d.phone || '', email: d.email || '', batches: [] }; db.faculty.push(f); return f; },
  assignBatches: (d) => { const f = db.faculty.find((x) => x.id === d.id); if (f) f.batches = d.batchIds; return f; },
  adminBatches: () => db.batches.map((b) => ({ ...b, faculty: db.faculty.filter((f) => f.batches.includes(b.id)).map((f) => f.name), courseName: (mock.courses().find((p) => p.id === b.course) || {}).name })),
  addBatch: (d) => { const b = { id: 'B' + (db.seq++), name: d.name, course: d.course, timing: d.timing, room: d.room || '', seats: Number(d.seats) || 40, filled: 0 }; db.batches.push(b); return b; },
  adminFees: () => ({
    collected: db.payments.filter((p) => p.status === 'Paid').reduce((a, p) => a + p.amount, 0),
    pending: db.enrollments.reduce((a, e) => a + (e.fee - e.paid), 0),
    payments: db.payments.map((p) => ({ ...p, student: (db.students.find((s) => s.id === p.studentId) || {}).name || p.studentId })),
    dues: db.enrollments.filter((e) => e.fee > e.paid).map((e) => ({ ...enr(e), due: e.fee - e.paid })),
  }),
  adminEnquiries: () => db.enquiries,
  setEnquiryStatus: (d) => { const q = db.enquiries.find((x) => x.id === d.id); if (q) q.status = d.status; return q; },
};

// In-memory demo database. The real backend replaces all of this.
const iso = (n) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
const inr = (n) => '₹' + Number(n).toLocaleString('en-IN');
const db = {
  seq: 100,
  fee: [
    { id: 'I1', label: 'At admission (40%)', due: '2026-04-10', amount: 48000, status: 'Paid', receipt: 'RCPT-5001' },
    { id: 'I2', label: 'After 3 months (30%)', due: '2026-07-10', amount: 36000, status: 'Paid', receipt: 'RCPT-5002' },
    { id: 'I3', label: 'After 6 months (30%)', due: '2026-12-10', amount: 36000, status: 'Due', receipt: '' },
  ],
  students: [
    { id: 'S1001', name: 'Rahul Verma', phone: '98765 43210', email: 'rahul@example.com', class: 'Class 12', city: 'Bokaro', parent: 'Suresh Verma', status: 'Active', joined: '2026-04-10' },
    { id: 'S1002', name: 'Ananya Singh', phone: '98765 11122', email: 'ananya@example.com', class: 'Class 11', city: 'Bokaro', parent: 'Rakesh Singh', status: 'Active', joined: '2026-04-12' },
    { id: 'S1003', name: 'Mohit Kumar', phone: '97010 22334', email: 'mohit@example.com', class: 'Class 12', city: 'Chas', parent: 'Dinesh Kumar', status: 'Active', joined: '2026-04-20' },
    { id: 'S1004', name: 'Sana Parveen', phone: '99345 55667', email: 'sana@example.com', class: 'Class 11', city: 'Bokaro', parent: 'Imran Ali', status: 'Active', joined: '2026-05-02' },
    { id: 'S1005', name: 'Kunal Mahto', phone: '98300 77889', email: 'kunal@example.com', class: 'Class 10', city: 'Bokaro', parent: 'Ramesh Mahto', status: 'Active', joined: '2026-05-15' },
    { id: 'S1006', name: 'Neha Das', phone: '90310 99001', email: 'neha@example.com', class: 'Class 9', city: 'Bokaro', parent: 'Subir Das', status: 'Inactive', joined: '2026-06-01' },
  ],
  faculty: [
    { id: 'F1', name: 'Dr. A. Kumar', subject: 'Physics', qualification: 'M.Sc., Ph.D. (Physics)', experience: '12 years', phone: '98000 11111', email: 'a.kumar@myacademy.example', batches: ['B1', 'B2'] },
    { id: 'F2', name: 'S. Mishra', subject: 'Chemistry', qualification: 'M.Sc. (Chemistry)', experience: '9 years', phone: '98000 22222', email: 's.mishra@myacademy.example', batches: ['B1', 'B2', 'B6'] },
    { id: 'F3', name: 'R. Prasad', subject: 'Maths', qualification: 'M.Sc. (Maths), B.Ed.', experience: '10 years', phone: '98000 33333', email: 'r.prasad@myacademy.example', batches: ['B1', 'B2', 'B5'] },
    { id: 'F4', name: 'Dr. N. Sinha', subject: 'Biology', qualification: 'M.Sc., Ph.D. (Zoology)', experience: '11 years', phone: '98000 44444', email: 'n.sinha@myacademy.example', batches: ['B3', 'B4'] },
  ],
  batches: [
    { id: 'B1', name: 'JEE Class 11, Morning', course: 'jee-11', timing: 'Mon–Sat, 7:00 AM to 1:00 PM', room: '203', seats: 40, filled: 34 },
    { id: 'B2', name: 'JEE Class 12, Morning', course: 'jee-12', timing: 'Mon–Sat, 7:00 AM to 1:00 PM', room: '204', seats: 40, filled: 38 },
    { id: 'B5', name: 'Foundation Class 9', course: 'fd-9', timing: 'Mon–Fri, 4:00 PM to 6:30 PM', room: '102', seats: 30, filled: 22 },
    { id: 'B6', name: 'CBSE Class 10', course: 'cbse-10', timing: 'Mon–Sat, 4:00 PM to 6:00 PM', room: '101', seats: 40, filled: 31 },
  ],
  enrollments: [
    { id: 'E1', studentId: 'S1001', planId: 'jee-12', batchId: 'B2', date: '2026-04-10', fee: 120000, paid: 84000 },
    { id: 'E2', studentId: 'S1002', planId: 'jee-11', batchId: 'B1', date: '2026-04-12', fee: 120000, paid: 120000 },
    { id: 'E5', studentId: 'S1005', planId: 'cbse-10', batchId: 'B6', date: '2026-05-15', fee: 35000, paid: 35000 },
  ],
  payments: [
    { id: 'P1', studentId: 'S1005', amount: 35000, date: '2026-12-01', mode: 'UPI', status: 'Paid', receipt: 'RCPT-6005' },
    { id: 'P2', studentId: 'S1004', amount: 33000, date: '2026-11-26', mode: 'Card', status: 'Paid', receipt: 'RCPT-6004' },
    { id: 'P3', studentId: 'S1001', amount: 36000, date: '2026-07-10', mode: 'UPI', status: 'Paid', receipt: 'RCPT-5002' },
    { id: 'P4', studentId: 'S1003', amount: 44000, date: '2026-04-20', mode: 'Cash', status: 'Paid', receipt: 'RCPT-6003' },
    { id: 'P5', studentId: 'S1002', amount: 120000, date: '2026-04-12', mode: 'Net banking', status: 'Paid', receipt: 'RCPT-6002' },
  ],
  enquiries: [
    { id: 'Q2', name: 'Amit Gupta', phone: '97345 12345', message: 'MARC test, Class 9, Bokaro', source: 'Scholarship test', status: 'New', date: iso(-2) },
    { id: 'Q3', name: 'Rekha Devi', phone: '99000 88777', message: 'Wants a demo class for Class 8 foundation.', source: 'Phone', status: 'Contacted', date: iso(-4) },
    { id: 'Q4', name: 'Vikash Yadav', phone: '90000 12121', message: 'JEE dropper batch details', source: 'Walk-in', status: 'Visited', date: iso(-6) },
  ],
  news: [
    { id: 'N1', type: 'alert', title: 'JEE Main 2027 Session 1 dates announced', text: 'NTA has announced that Session 1 will be held on 20, 21, 22, 23, 24 and 28 January 2027. Please check the official NTA website for the admit card and city slip.', date: '2026-10-24', important: true, place: '', link: 'https://jeemain.nta.nic.in' },
    { id: 'N2', type: 'news', title: 'MARC admission and scholarship test announced', text: 'MyAcademy will hold the MARC test for Class 8 to 12 and droppers. Scholarships up to 100%*. The test date will be announced soon.', date: '2026-11-20', important: true, place: '', link: '/admissions#scholarship' },
    { id: 'N3', type: 'event', title: 'Free demo class for Class 8 to 10', text: 'Attend a free demo class, meet our faculty and see how we teach.', date: '2026-12-14', important: false, place: 'Bokaro centre, 10:00 AM', link: '/contact' },
    { id: 'N4', type: 'update', title: 'New weekend batches start at the Bokaro centre', text: 'Weekend batches for Class 8 to 10 Foundation begin this month. Seats are limited.', date: '2026-11-14', important: false, place: '', link: '/courses#foundation' },
    { id: 'N6', type: 'event', title: 'Parent–teacher meeting', text: 'Parents can meet teachers, see test analysis and plan the next months together.', date: '2026-12-20', important: false, place: 'Bokaro centre, 11:00 AM', link: '/contact' },
    { id: 'N7', type: 'update', title: 'Student portal now shows weak chapters', text: 'After every test, the portal now lists the chapters where a student lost the most marks.', date: '2026-11-05', important: false, place: '', link: '/login' },
  ],
};
const stu = (s) => { const e = db.enrollments.find((x) => x.studentId === s.id); const plan = e && mock.courses().find((p) => p.id === e.planId); return { ...s, course: plan ? plan.name : '–', fee: e ? (e.paid >= e.fee ? 'Paid' : e.paid > 0 ? 'Partial' : 'Due') : '–' }; };
const enr = (e) => { const s = db.students.find((x) => x.id === e.studentId) || {}; const plan = mock.courses().find((p) => p.id === e.planId) || {}; const b = db.batches.find((x) => x.id === e.batchId) || {}; return { ...e, student: s.name || e.studentId, course: plan.name, batch: b.name }; };
