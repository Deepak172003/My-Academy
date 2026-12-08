Put student profile photos in this folder.
Use these file names (square photo, at least 200 x 200 px, .jpg):
  aarav-sharma.jpg, priya-kumari.jpg, rohit-singh.jpg, neha-das.jpg, kunal-mahto.jpg
Until a photo exists, the review card shows the student's initials in a circle.
To add a new student, add a line in src/api/mock.js (or return it from the backend /testimonials API)
with  photo: '/students/<file-name>.jpg'
