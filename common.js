var demoUsers = {
  admin: { password: 'admin123', role: 'admin', name: 'Admin' },
  ravi: { password: 'pass123', role: 'student', name: 'Ravi Kumar' },
  priya: { password: 'pass123', role: 'student', name: 'Priya Singh' },
  arjun: { password: 'pass123', role: 'student', name: 'Arjun Mehta' },
  sneha: { password: 'pass123', role: 'student', name: 'Sneha Reddy' },
  imran: { password: 'pass123', role: 'student', name: 'Imran Khan' },
  pooja: { password: 'pass123', role: 'student', name: 'Pooja Nair' },
  mohan: { password: 'staff123', role: 'staff', name: 'Mohan Lal' },
  geeta: { password: 'staff123', role: 'staff', name: 'Geeta Devi' }
};

var hostelData = loadData('hostelData', [
  {
    id: 1,
    name: 'Sunrise Boys Hostel',
    type: 'Boys',
    warden: 'Mr. Rajesh Verma',
    contact: '9876500001',
    floors: 3,
    facilities: 'Wi-Fi, Reading Hall, Gym Corner',
    latitude: 12.9716,
    longitude: 77.5946,
    geofenceMeters: 250
  },
  {
    id: 2,
    name: 'Lotus Girls Hostel',
    type: 'Girls',
    warden: 'Ms. Kavita Sharma',
    contact: '9876500002',
    floors: 4,
    facilities: 'Wi-Fi, Laundry, Study Lounge',
    latitude: 12.9769,
    longitude: 77.5993,
    geofenceMeters: 250
  }
]);

var roomData = loadData('roomData', [
  { id: 1, hostelId: 1, number: 'A-101', block: 'A', type: 'Non-AC', gender: 'Male', capacity: 2, occupied: 2 },
  { id: 2, hostelId: 1, number: 'A-102', block: 'A', type: 'AC', gender: 'Male', capacity: 2, occupied: 1 },
  { id: 3, hostelId: 2, number: 'B-101', block: 'B', type: 'Non-AC', gender: 'Female', capacity: 2, occupied: 1 },
  { id: 4, hostelId: 2, number: 'B-102', block: 'B', type: 'AC', gender: 'Female', capacity: 2, occupied: 1 },
  { id: 5, hostelId: 1, number: 'A-103', block: 'A', type: 'Non-AC', gender: 'Male', capacity: 3, occupied: 2 },
  { id: 6, hostelId: 1, number: 'A-104', block: 'A', type: 'AC', gender: 'Male', capacity: 2, occupied: 1 },
  { id: 7, hostelId: 2, number: 'B-103', block: 'B', type: 'Non-AC', gender: 'Female', capacity: 3, occupied: 2 },
  { id: 8, hostelId: 2, number: 'B-104', block: 'B', type: 'AC', gender: 'Female', capacity: 2, occupied: 1 },
  { id: 9, hostelId: 1, number: 'C-201', block: 'C', type: 'Premium AC', gender: 'Male', capacity: 2, occupied: 1 },
  { id: 10, hostelId: 2, number: 'D-201', block: 'D', type: 'Premium AC', gender: 'Female', capacity: 2, occupied: 1 }
]);

var studentData = loadData('studentData', [
  { id: 1, username: 'ravi', name: 'Ravi Kumar', course: 'B.Tech CSE', year: '2nd Year', roomId: 1, feePaid: true },
  { id: 2, username: 'priya', name: 'Priya Singh', course: 'B.Sc Maths', year: '1st Year', roomId: 3, feePaid: false },
  { id: 3, username: 'arjun', name: 'Arjun Mehta', course: 'B.Com', year: '3rd Year', roomId: 5, feePaid: true },
  { id: 4, username: 'sneha', name: 'Sneha Reddy', course: 'BBA', year: '2nd Year', roomId: 7, feePaid: false },
  { id: 5, username: 'imran', name: 'Imran Khan', course: 'MCA', year: 'PG', roomId: 9, feePaid: true },
  { id: 6, username: 'pooja', name: 'Pooja Nair', course: 'M.Sc Physics', year: 'PG', roomId: 10, feePaid: false }
]);

var paymentData = loadData('paymentData', [
  { id: 1, studentId: 1, month: 'March 2026', amount: 4000, status: 'PAID' },
  { id: 2, studentId: 2, month: 'March 2026', amount: 4000, status: 'PENDING' },
  { id: 3, studentId: 3, month: 'March 2026', amount: 4200, status: 'PAID' },
  { id: 4, studentId: 4, month: 'March 2026', amount: 4000, status: 'PENDING' },
  { id: 5, studentId: 5, month: 'March 2026', amount: 5000, status: 'PAID' },
  { id: 6, studentId: 6, month: 'March 2026', amount: 5000, status: 'PENDING' }
]);

var complaintData = loadData('complaintData', [
  { id: 1, studentId: 1, name: 'Ravi Kumar', text: 'Tube light is not working.', status: 'OPEN' },
  { id: 2, studentId: 2, name: 'Priya Singh', text: 'Water tap is leaking.', status: 'OPEN' }
]);

var noticeData = loadData('noticeData', [
  { id: 1, title: 'Hostel meeting', text: 'Meeting at 5 PM in the hall.' },
  { id: 2, title: 'Fee reminder', text: 'Please pay hostel fee before 20 March.' }
]);

var logData = loadData('logData', [
  { id: 1, room: 'A-101', staff: 'Mohan Lal', work: 'Changed tube light', status: 'DONE' },
  { id: 2, room: 'B-101', staff: 'Geeta Devi', work: 'Fixed water tap', status: 'DONE' }
]);

var facilityData = loadData('facilityData', [
  {
    id: 1,
    hostelId: 1,
    name: 'Wi-Fi Internet',
    category: 'Connectivity',
    availability: 'AVAILABLE',
    timing: '24x7',
    contact: 'IT Desk - Ext 101',
    notes: 'High speed internet across all floors'
  },
  {
    id: 2,
    hostelId: 1,
    name: 'Reading Hall',
    category: 'Study',
    availability: 'AVAILABLE',
    timing: '6:00 AM - 11:00 PM',
    contact: 'Warden Office',
    notes: 'Silent zone with charging points'
  },
  {
    id: 3,
    hostelId: 2,
    name: 'Laundry Room',
    category: 'Utilities',
    availability: 'LIMITED',
    timing: '7:00 AM - 9:00 PM',
    contact: 'Laundry Desk - Ext 204',
    notes: 'Slots are allotted floor-wise'
  },
  {
    id: 4,
    hostelId: 2,
    name: 'Study Lounge',
    category: 'Study',
    availability: 'AVAILABLE',
    timing: '24x7',
    contact: 'Warden Office',
    notes: 'Group discussion tables available'
  }
]);

var attendanceData = loadData('attendanceData', []);

var preregData = loadData('preregData', [
  {
    id: 1,
    name: 'Karan Patel',
    course: 'MBA',
    gender: 'Male',
    room: 'A-102',
    preferredHostel: 'Sunrise Boys Hostel',
    status: 'PENDING'
  }
]);

function loadData(key, fallback) {
  var saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : fallback;
}

function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function saveAllData() {
  saveData('hostelData', hostelData);
  saveData('roomData', roomData);
  saveData('studentData', studentData);
  saveData('paymentData', paymentData);
  saveData('complaintData', complaintData);
  saveData('noticeData', noticeData);
  saveData('logData', logData);
  saveData('facilityData', facilityData);
  saveData('attendanceData', attendanceData);
  saveData('preregData', preregData);
}

function loginUser(username, password, role) {
  var user = demoUsers[username];
  if (!user) return false;
  if (user.password !== password || user.role !== role) return false;

  localStorage.setItem('loginUser', JSON.stringify({
    username: username,
    role: user.role,
    name: user.name
  }));
  return true;
}

function getLoginUser(expectedRole) {
  var user = JSON.parse(localStorage.getItem('loginUser') || 'null');
  if (!user) {
    window.location.href = 'index.html';
    return null;
  }
  if (expectedRole && user.role !== expectedRole) {
    window.location.href = 'index.html';
    return null;
  }
  return user;
}

function logout() {
  localStorage.removeItem('loginUser');
  window.location.href = 'index.html';
}

function roomStatus(room) {
  if (room.occupied === 0) return 'EMPTY';
  if (room.occupied >= room.capacity) return 'FULL';
  return 'AVAILABLE';
}

function statusClass(text) {
  if (text === 'PAID' || text === 'DONE' || text === 'APPROVED' || text === 'AVAILABLE' || text === 'PRESENT') return 'green';
  if (text === 'PENDING' || text === 'OPEN' || text === 'LIMITED' || text === 'MAINTENANCE') return 'orange';
  if (text === 'FULL' || text === 'UNAVAILABLE' || text === 'OUTSIDE') return 'red';
  return 'blue';
}

function tag(text) {
  return '<span class="tag ' + statusClass(text) + '">' + text + '</span>';
}

function byId(id) {
  return document.getElementById(id);
}

function showSection(sectionId, allIds) {
  for (var i = 0; i < allIds.length; i++) {
    byId(allIds[i]).classList.remove('active');
  }
  byId(sectionId).classList.add('active');
}

function getStudentByUsername(username) {
  for (var i = 0; i < studentData.length; i++) {
    if (studentData[i].username === username) return studentData[i];
  }
  return null;
}

function getHostelById(id) {
  for (var i = 0; i < hostelData.length; i++) {
    if (hostelData[i].id === id) return hostelData[i];
  }
  return null;
}

function getHostelByName(name) {
  for (var i = 0; i < hostelData.length; i++) {
    if (hostelData[i].name === name) return hostelData[i];
  }
  return null;
}

function syncRoomHostelData() {
  var defaultHostelId = hostelData.length ? hostelData[0].id : null;

  for (var i = 0; i < roomData.length; i++) {
    if (!roomData[i].hostelId) {
      roomData[i].hostelId = roomData[i].block === 'B' && hostelData.length > 1 ? hostelData[1].id : defaultHostelId;
    }
  }
}

function ensureExpandedSeedData() {
  var extraRooms = [
    { id: 5, hostelId: 1, number: 'A-103', block: 'A', type: 'Non-AC', gender: 'Male', capacity: 3, occupied: 2 },
    { id: 6, hostelId: 1, number: 'A-104', block: 'A', type: 'AC', gender: 'Male', capacity: 2, occupied: 1 },
    { id: 7, hostelId: 2, number: 'B-103', block: 'B', type: 'Non-AC', gender: 'Female', capacity: 3, occupied: 2 },
    { id: 8, hostelId: 2, number: 'B-104', block: 'B', type: 'AC', gender: 'Female', capacity: 2, occupied: 1 },
    { id: 9, hostelId: 1, number: 'C-201', block: 'C', type: 'Premium AC', gender: 'Male', capacity: 2, occupied: 1 },
    { id: 10, hostelId: 2, number: 'D-201', block: 'D', type: 'Premium AC', gender: 'Female', capacity: 2, occupied: 1 }
  ];

  var extraStudents = [
    { id: 3, username: 'arjun', name: 'Arjun Mehta', course: 'B.Com', year: '3rd Year', roomId: 5, feePaid: true },
    { id: 4, username: 'sneha', name: 'Sneha Reddy', course: 'BBA', year: '2nd Year', roomId: 7, feePaid: false },
    { id: 5, username: 'imran', name: 'Imran Khan', course: 'MCA', year: 'PG', roomId: 9, feePaid: true },
    { id: 6, username: 'pooja', name: 'Pooja Nair', course: 'M.Sc Physics', year: 'PG', roomId: 10, feePaid: false }
  ];

  var extraPayments = [
    { id: 3, studentId: 3, month: 'March 2026', amount: 4200, status: 'PAID' },
    { id: 4, studentId: 4, month: 'March 2026', amount: 4000, status: 'PENDING' },
    { id: 5, studentId: 5, month: 'March 2026', amount: 5000, status: 'PAID' },
    { id: 6, studentId: 6, month: 'March 2026', amount: 5000, status: 'PENDING' }
  ];

  for (var i = 0; i < extraRooms.length; i++) {
    var roomExists = roomData.some(function (item) { return item.number === extraRooms[i].number; });
    if (!roomExists) roomData.push(extraRooms[i]);
  }

  for (var j = 0; j < extraStudents.length; j++) {
    var studentExists = studentData.some(function (item) { return item.username === extraStudents[j].username; });
    if (!studentExists) studentData.push(extraStudents[j]);
  }

  for (var k = 0; k < extraPayments.length; k++) {
    var paymentExists = paymentData.some(function (item) {
      return item.studentId === extraPayments[k].studentId && item.month === extraPayments[k].month;
    });
    if (!paymentExists) paymentData.push(extraPayments[k]);
  }
}

function getFacilitiesByHostel(hostelId) {
  return facilityData.filter(function (item) {
    return item.hostelId === hostelId;
  });
}

function getTodayDateString() {
  var now = new Date();
  var month = String(now.getMonth() + 1).padStart(2, '0');
  var day = String(now.getDate()).padStart(2, '0');
  return now.getFullYear() + '-' + month + '-' + day;
}

function getDistanceMeters(lat1, lon1, lat2, lon2) {
  var toRad = function (value) {
    return (value * Math.PI) / 180;
  };

  var earthRadius = 6371000;
  var dLat = toRad(lat2 - lat1);
  var dLon = toRad(lon2 - lon1);
  var a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);

  var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(earthRadius * c);
}

syncRoomHostelData();
ensureExpandedSeedData();

saveAllData();
