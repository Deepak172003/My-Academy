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
    const bro = { jee: '/brochures/MyAcademy-IIT-JEE-Brochure.pdf', neet: '/brochures/MyAcademy-NEET-Brochure.pdf', foundation: '/brochures/MyAcademy-Foundation-Class-8-10-Brochure.pdf', boards: '/brochures/MyAcademy-Board-Preparation-Brochure.pdf' };
    const mk = (id, category, level, name, summary, duration, batch, fee, seats, subjects, features, board_) => ({ id, category, level, name, summary, duration, batch, fee, seats, subjects, features, board: board_, installments: inst, brochure: bro[category] });
    const pcm = ['Physics', 'Chemistry', 'Maths'], pcb = ['Physics', 'Chemistry', 'Biology'], sch = ['Maths', 'Science', 'Social Science', 'English'];
    return [
      mk('jee-11', 'jee', 'Class 11', 'IIT-JEE, Class 11', 'Build strong fundamentals for JEE Main and Advanced from the first day of Class 11.', '2-year program (Class 11 and 12)', 'Morning, Mon–Sat, 7:00 AM to 1:00 PM', 120000, '40 seats', pcm, exam),
      mk('jee-12', 'jee', 'Class 12', 'IIT-JEE, Class 12', 'Complete the syllabus, then practise at exam level for JEE Main and Advanced.', '1-year program', 'Morning, Mon–Sat, 7:00 AM to 1:00 PM', 120000, '40 seats', pcm, exam),
      mk('jee-d', 'jee', 'Dropper', 'IIT-JEE, Dropper batch', 'A focused one-year plan for students taking another attempt at JEE.', '1-year program', 'Full day, Mon–Sat, 8:00 AM to 4:00 PM', 135000, '30 seats', pcm, exam),
      mk('neet-11', 'neet', 'Class 11', 'NEET, Class 11', 'Start NEET preparation early with strong Biology, Physics and Chemistry basics.', '2-year program (Class 11 and 12)', 'Evening, Mon–Sat, 3:00 PM to 8:00 PM', 110000, '40 seats', pcb, exam),
      mk('neet-12', 'neet', 'Class 12', 'NEET, Class 12', 'Finish the syllabus and raise your speed and accuracy for NEET UG.', '1-year program', 'Evening, Mon–Sat, 3:00 PM to 8:00 PM', 110000, '40 seats', pcb, exam),
      mk('neet-d', 'neet', 'Dropper', 'NEET, Dropper batch', 'A focused one-year plan for students taking another attempt at NEET UG.', '1-year program', 'Full day, Mon–Sat, 8:00 AM to 4:00 PM', 125000, '30 seats', pcb, exam),
      mk('fd-8', 'foundation', 'Class 8', 'Foundation, Class 8', 'A strong base for Class 9 and 10, with Maths and Science in depth.', '1 year', 'Weekday evening, Mon–Fri, 4:00 PM to 6:00 PM', 36000, '30 seats', sch, base),
      mk('fd-9', 'foundation', 'Class 9', 'Foundation, Class 9', 'Prepare for boards and early competitive exams side by side.', '1 year', 'Weekday evening, Mon–Fri, 4:00 PM to 6:30 PM', 42000, '30 seats', sch, base),
      mk('fd-10', 'foundation', 'Class 10', 'Foundation, Class 10', 'Board-focused Foundation with a bridge to Class 11 Science.', '1 year', 'Weekday evening, Mon–Fri, 4:00 PM to 6:30 PM', 45000, '30 seats', sch, base),
      mk('cbse-10', 'boards', 'Class 10', 'CBSE Board, Class 10', 'Score well in the Class 10 board exam with focused revision and practice.', '1 year', 'Evening, Mon–Sat, 4:00 PM to 6:00 PM', 35000, '40 seats', sch, board, 'CBSE'),
      mk('cbse-12', 'boards', 'Class 12', 'CBSE Board, Class 12', 'Board preparation for Science students, alongside JEE or NEET if needed.', '1 year', 'Evening, Mon–Sat, 4:00 PM to 6:30 PM', 40000, '40 seats', ['Physics', 'Chemistry', 'Maths or Biology', 'English'], board, 'CBSE'),
      mk('icse-10', 'boards', 'Class 10', 'ICSE Board, Class 10', 'Complete ICSE syllabus coverage with regular tests and doubt support.', '1 year', 'Evening, Mon–Sat, 4:00 PM to 6:00 PM', 38000, '30 seats', sch, board, 'ICSE'),
      mk('jac-10-12', 'boards', 'Class 10 and 12', 'JAC Board, Class 10 and 12', 'Preparation for the Jharkhand board exams in Class 10 and Class 12.', '1 year', 'Evening, Mon–Sat, 4:00 PM to 6:00 PM', 32000, '40 seats', ['Maths', 'Science', 'Social Science', 'English'], board, 'JAC'),
    ];
  },
  results: () => [
    { id: 1, student: 'Aarav Sharma', photo: '/students/aarav-sharma.jpg', exam: 'JEE Advanced 2026', rank: 'AIR 47', quote: 'Weekly tests showed me which chapters to fix.' },
    { id: 2, student: 'Rohit Singh', photo: '/students/rohit-singh.jpg', exam: 'JEE Main 2026', rank: 'AIR 389', quote: 'The study plan kept me consistent.' },
    { id: 3, student: 'Kunal Mahto', photo: '/students/kunal-mahto.jpg', exam: 'Class 10 CBSE', rank: '97.6%', quote: 'Small batches meant every doubt got answered.' },
    { id: 4, student: 'Priya Kumari', photo: '/students/priya-kumari.jpg', exam: 'NEET UG 2026', rank: 'AIR 112', quote: 'Doubt sessions after class made the difference.' },
    { id: 5, student: 'Neha Das', photo: '/students/neha-das.jpg', exam: 'Class 12 CBSE', rank: '98.2%', quote: 'Short notes before every test saved me.' },
    { id: 6, student: 'Sana Parveen', photo: '/students/sana-parveen.jpg', exam: 'NEET UG 2026', rank: 'AIR 240', quote: 'Practice papers built my speed.' },
  ],
  banners: () => [
    { id: 1, tag: 'Admissions open', title: 'Join the 2027 JEE and NEET batches', text: 'Limited seats in morning and evening batches.', cta: 'Apply now', link: '/admissions', student: '/images/banners/student-1.png', chips: ['Small batches', 'Weekly tests', 'Expert mentors'], theme: 'red' },
    { id: 2, tag: 'Admission test', title: 'MARC: take the challenge, be future ready', text: 'MyAcademy Admission and Readiness Challenge for Class 8 to 12 and droppers. Scholarships up to 100%*.', cta: 'Register for MARC', link: '/admissions', image: '/images/banners/bg-2.jpg', chips: ['3 hours', 'Class 8 to 12 and droppers', 'Date coming soon'], theme: 'dark' },
    { id: 3, tag: 'Our results', title: '1,850+ selections in IITs, NITs and medical colleges', text: 'See the students behind the ranks.', cta: 'View results', link: '/results', image: '/images/banners/bg-3.jpg', chips: ['Live classes', 'Doubt solving'], theme: 'maroon' },
  ],
  // SAMPLE numbers: replace with the institute's real figures.
  homeStats: () => [
    { icon: 'live', value: 'Daily', label: 'Live interactive classes' },
    { icon: 'paper', value: '50,000+', label: 'Tests, sample papers and notes' },
    { icon: 'help', value: '24×7', label: 'Doubt-solving sessions' },
    { icon: 'badge', value: '1', label: 'Offline centre in Bokaro' },
  ],
  categories: () => [
    { id: 'neet', image: '/images/exams/neet.jpg', icon: 'cross', name: 'NEET', blurb: 'Medical entrance preparation', levels: [['Class 11', 'class-11'], ['Class 12', 'class-12'], ['Dropper', 'dropper']] },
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
    { id: 0, featured: true, name: 'Meera Singh', result: 'NEET UG 2026 · AIR 98', category: 'NEET', photo: '/students/meera-singh.jpg', thumb: '/images/featured-review.jpg', video: '#', quote: 'I joined after Class 12 with weak Chemistry. Weekly tests and patient teachers helped me rebuild my basics and finish in the top 100.' },
    { id: 1, name: 'Aarav Sharma', result: 'JEE Advanced 2026 · AIR 47', category: 'IIT JEE', photo: '/students/aarav-sharma.jpg', quote: 'The weekly tests showed me exactly which chapters were weak. I fixed them one by one, and my confidence grew every month.' },
    { id: 2, name: 'Priya Kumari', result: 'NEET UG 2026 · AIR 112', category: 'NEET', photo: '/students/priya-kumari.jpg', quote: 'Teachers stayed after class to clear every doubt. Biology finally felt easy to revise.' },
    { id: 3, name: 'Rohit Singh', result: 'JEE Main 2026 · AIR 389', category: 'IIT JEE', photo: '/students/rohit-singh.jpg', quote: 'My study plan kept me consistent. The small batch meant I was never lost in the crowd.' },
    { id: 4, name: 'Neha Das', result: 'Class 12 CBSE · 98.2%', category: 'School Boards', photo: '/students/neha-das.jpg', quote: 'Short notes before each test saved me so much time during board revision.' },
    { id: 5, name: 'Kunal Mahto', result: 'Class 10 CBSE · 97.6%', category: 'School Boards', photo: '/students/kunal-mahto.jpg', quote: 'Practice papers every week made the final exam feel familiar instead of scary.' },
  ],
  // SAMPLE channels: replace with the institute's real YouTube channels and subscriber counts.
  youtube: () => [
    { id: 1, name: 'MyAcademy', subs: '25K', url: '#', theme: 't1' },
    { id: 2, name: 'JEE with MyAcademy', subs: '12K', url: '#', theme: 't2' },
    { id: 3, name: 'NEET with MyAcademy', subs: '10K', url: '#', theme: 't3' },
    { id: 4, name: 'Foundation Classes', subs: '6K', url: '#', theme: 't4' },
    { id: 5, name: 'Board Exam Help', subs: '8K', url: '#', theme: 't5' },
  ],
  // SAMPLE analysis and stories: replace with the institute's real figures, photos and video links.
  resultsAnalysis: () => ({
    stats: [{ value: '1,850+', label: 'Selections in 5 years', theme: 't1' }, { value: '48', label: 'Ranks in the top 500', theme: 't2' }, { value: '640', label: 'Board scores above 90%', theme: 't3' }, { value: '3,200+', label: 'Students taught', theme: 't4' }],
    byExam: [{ label: 'JEE Main', value: 780 }, { label: 'JEE Advanced', value: 250 }, { label: 'NEET UG', value: 820 }, { label: 'Boards (90%+)', value: 640 }],
    byYear: [{ year: '2022', jee: 100, neet: 70 }, { year: '2023', jee: 150, neet: 110 }, { year: '2024', jee: 200, neet: 160 }, { year: '2025', jee: 250, neet: 200 }, { year: '2026', jee: 330, neet: 280 }],
    placement: [{ label: 'IITs', value: 180 }, { label: 'NITs and IIITs', value: 420 }, { label: 'Medical colleges', value: 820 }, { label: 'Other colleges', value: 430 }],
  }),
  // video = a YouTube link (https://www.youtube.com/watch?v=...) or a file such as /videos/story-1.mp4. Leave '' until the video is ready.
  successStories: () => [
    { id: 1, name: 'Aarav Sharma', result: 'JEE Advanced 2026 · AIR 47', category: 'IIT JEE', photo: '/students/aarav-sharma.jpg', video: '', thumb: '', story: 'Aarav joined in Class 11 with good marks but little exam practice. Weekly tests showed him which chapters were weak, and his mentor built a plan around them. By Class 12 he was finishing full-length tests with time to spare.' },
    { id: 2, name: 'Priya Kumari', result: 'NEET UG 2026 · AIR 112', category: 'NEET', photo: '', video: '', thumb: '', story: 'Priya found Chemistry hard in her first year. Doubt sessions after class and short revision notes helped her turn it into her best subject. She kept a daily routine and took every test seriously.' },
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
      { year: '2022', title: 'New programs', text: 'NEET and Foundation programs are added.' },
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
  news: () => [
    { id: 1, date: '2026-11-20', title: 'Scholarship test registrations open for the 2027 session' },
    { id: 2, date: '2026-11-14', title: 'New weekend batches start at the Bokaro centre' },
    { id: 3, date: '2026-11-05', title: 'JEE Main 2027 exam dates and alerts published' },
  ],
  login: (d) => ({ token: 'demo-token', user: { name: d.email.includes('admin') ? 'Admin' : 'Rahul Verma', role: d.email.includes('admin') ? 'admin' : 'student' } }),
  dashboard: () => ({ course: 'JEE Main & Advanced, Morning batch', nextClass: { subject: 'Physics', time: 'Tomorrow, 7:00 AM', room: '204' }, activity: ['Chapter Test 6 completed', 'Notes added: Thermodynamics'] }),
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
  materials: () => [
    { id: 1, type: 'Notes', title: 'Mechanics summary', url: '#' },
    { id: 2, type: 'Notes', title: 'Organic chemistry reactions', url: '#' },
    { id: 3, type: 'Previous-year papers', title: 'JEE Main 2021–2026', url: '#' },
    { id: 4, type: 'Books', title: 'HC Verma, NCERT', url: '#' },
  ],
  performance: () => ({ subjects: [{ name: 'Physics', pct: 78 }, { name: 'Chemistry', pct: 64 }, { name: 'Maths', pct: 85 }], predictedRank: '900–1,400' }),
  account: () => ({ name: 'Rahul Verma', batch: 'JM-24', email: 'rahul@example.com', fees: { total: 120000, paid: 90000, due: 30000, dueDate: '10 Dec 2026' } }),
  adminStats: () => ({ students: 2410, faculty: 126, batches: 58, feesThisMonth: 8400000 }),
};
