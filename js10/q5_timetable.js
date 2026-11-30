/**
 * Question 5: College Timetable Viewer
 * Demonstrates Fetch API GET with query params and conditional empty state rendering.
 */

const localFallbackTimetable = [
  { id: 1, day: "Monday", subject: "Data Structures & Algorithms", faculty: "Dr. Alan Turing", time: "09:00 AM - 10:30 AM", room: "CS-101" },
  { id: 2, day: "Monday", subject: "Database Management Systems", faculty: "Prof. Edgar Codd", time: "11:00 AM - 12:30 PM", room: "CS-204" },
  { id: 3, day: "Tuesday", subject: "Computer Networks & Security", faculty: "Dr. Vint Cerf", time: "10:00 AM - 11:30 AM", room: "NET-301" },
  { id: 4, day: "Wednesday", subject: "Operating Systems & Kernel Architecture", faculty: "Prof. Linus Torvalds", time: "09:00 AM - 10:30 AM", room: "OS-102" },
  { id: 5, day: "Wednesday", subject: "Cloud Computing & Distributed Systems", faculty: "Dr. Werner Vogels", time: "02:00 PM - 03:30 PM", room: "CLOUD-405" },
  { id: 6, day: "Thursday", subject: "Artificial Intelligence & Machine Learning", faculty: "Dr. Geoffrey Hinton", time: "11:00 AM - 12:30 PM", room: "AI-502" },
  { id: 7, day: "Friday", subject: "Web Architectures & Full-Stack Development", faculty: "Prof. Tim Berners-Lee", time: "10:00 AM - 11:30 AM", room: "WEB-201" }
];

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    initTimetableViewer();
  });
}

function initTimetableViewer() {
  const API_URL = 'http://localhost:3005/timetable';
  const daySelect = document.getElementById('daySelect');
  const grid = document.getElementById('timetableGrid');
  const noClassesBox = document.getElementById('noClassesBox');

  // Initial load for Monday
  loadTimetableForDay('Monday');

  daySelect.addEventListener('change', () => {
    loadTimetableForDay(daySelect.value);
  });

  function loadTimetableForDay(day) {
    grid.innerHTML = '<div style="grid-column: 1 / -1; text-align:center; padding:30px; color:#64748b;">Loading timetable via Fetch API...</div>';
    noClassesBox.style.display = 'none';

    fetch(`${API_URL}?day=${encodeURIComponent(day)}`)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(classes => {
        renderClasses(classes);
      })
      .catch(() => {
        // Fallback filter
        const filtered = localFallbackTimetable.filter(c => c.day.toLowerCase() === day.toLowerCase());
        renderClasses(filtered);
      });
  }

  function renderClasses(classes) {
    grid.innerHTML = '';

    if (!classes || classes.length === 0) {
      grid.style.display = 'none';
      noClassesBox.style.display = 'block';
      return;
    }

    grid.style.display = 'grid';
    noClassesBox.style.display = 'none';

    classes.forEach(item => {
      const card = document.createElement('div');
      card.className = 'class-card';
      card.innerHTML = `
        <div class="class-time">⏰ ${item.time}</div>
        <h3 class="class-subject">${item.subject}</h3>
        <div class="class-faculty">👨‍🏫 Faculty: <strong>${item.faculty}</strong></div>
        <div class="class-room">📍 Location: <strong>${item.room || 'Main Campus'}</strong></div>
      `;
      grid.appendChild(card);
    });
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { initTimetableViewer, localFallbackTimetable };
}
