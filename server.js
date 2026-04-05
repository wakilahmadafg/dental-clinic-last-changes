const multer = require('multer');
const path = require('path');
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');
const session = require('express-session');
const app = express();
const fs = require('fs');
// app.use(cors({
//   origin: 'http://localhost:3001', // آدرس React
//   credentials: true
// }));

const dir = 'public/uploads/services/';
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/uploads/services/');
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}_${file.originalname}`;
    cb(null, uniqueName);
  }
});
const upload = multer({ storage });



  app.use(cors({
    origin: [
      "http://localhost:3000",
      "http://localhost:5173",
      "https://yourusername.github.io"
    ],
    credentials: true
  }));
  // res.header('Access-Control-Allow-Credentials', 'true');
  // res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  // res.header('Access-Control-Allow-Headers', 'Content-Type');
  // if (req.method === 'OPTIONS') {
  //   return res.sendStatus(200);
  // }

  // next();



app.use(bodyParser.json());
// اتصال به پایگاه‌داده
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '1234',
  database: 'hospital'
});
app.use(express.static('public'));

app.use('/uploads', express.static('public/uploads'));

app.use(session({
  secret: 'secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false, // اگر از http استفاده می‌کنی
    httpOnly: true
  }
}));

function parseLocalDateTime(dateStr) {
  const [datePart, timePart] = dateStr.split(' ');
  const [year, month, day] = datePart.split('-').map(Number);
  const [hour, minute, second] = timePart.split(':').map(Number);
  return new Date(year, month - 1, day, hour, minute, second);
}


app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  const sql = 'SELECT * FROM admin WHERE username = ? AND password = ?';
  db.query(sql, [username, password], (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'DB Error' });
    }

    if (results.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    req.session.isAdmin = true;
    res.json({ success: true });
  });
});


// بررسی ورود قبل از ورود به صفحه ادمین
app.get('/api/check-auth', (req, res) => {
  if (req.session.isAdmin) {
    res.json({ authenticated: true });
  } else {
    res.json({ authenticated: false });
  }
});

// خروج
app.post('/api/logout', (req, res) => {
  req.session.destroy(() => {
    res.json({ success: true });
  });
});


app.get('/api/doctors', (req, res) => {
  db.query('SELECT * FROM doctors', (err, doctors) => {
    if (err) return res.status(500).send(err);
    res.json(doctors);
  });
});

app.get('/api/booked-times', (req, res) => {
  const { doctor_id, date } = req.query;

  if (!doctor_id || !date) {
    return res.status(400).json({ error: 'اطلاعات ناقص است' });
  }

  const sql = `
    SELECT TIME(appointment_time) AS time_only 
    FROM appointments 
    WHERE doctor_id = ? AND DATE(appointment_time) = ? AND status = 'reserved'
  `;
  db.query(sql, [doctor_id, date], (err, results) => {
    if (err) return res.status(500).send(err);
    const times = results.map(r => r.time_only.slice(0, 5));
    res.json(times);
  });
});

app.post('/api/reserve', (req, res) => {
  const { name, phone, doctor_id, date, time_slot, problem } = req.body;

  if (!date || !time_slot) {
    return res.status(400).json({ error: 'تاریخ یا ساعت رزرو انتخاب نشده' });
  }

  const appointment_time = `${date} ${time_slot}`; // رشته ساده بدون ثانیه

  // اگر میخوای بررسی زمان انجام بدی، باید خودت رشته را به Date تبدیل کنی با توجه به timezone خودت یا از کتابخونه کمک بگیری.

  const now = new Date();
  const selectedTime = new Date(`${date}T${time_slot}:00`);

  if (selectedTime <= now) {
    return res.status(400).json({ error: 'زمان نوبت باید در آینده باشد' });
  }

  const bufferMinutes = 15;
  const bufferMs = bufferMinutes * 60 * 1000;

  const conflictQuery = `
    SELECT appointment_time FROM appointments
    WHERE doctor_id = ? AND appointment_time LIKE ?
      AND status = 'reserved'
  `;
  // چون appointment_time رشته است، برای تاریخ از LIKE استفاده میکنیم
  const likeDate = `${date}%`;

  db.query(conflictQuery, [doctor_id, likeDate], (err, results) => {
    if (err) return res.status(500).json({ error: 'خطا در بررسی زمان‌های قبلی' });

    const conflict = results.some(row => {
      const dbTimeStr = row.appointment_time; // رشته مثل "2025-08-05 10:30"
      const dbTime = new Date(dbTimeStr.replace(' ', 'T') + ':00'); // تبدیل به Date برای محاسبه فاصله
      return Math.abs(dbTime.getTime() - selectedTime.getTime()) < bufferMs;
    });

    if (conflict) {
      return res.status(400).json({
        error: `⛔ این ساعت خیلی به نوبت‌های دیگر نزدیک است. حداقل فاصله ${bufferMinutes} دقیقه باید باشد.`
      });
    }

    const insertSql = `
      INSERT INTO appointments (patient_name, phone, doctor_id, appointment_time, problem, status)
      VALUES (?, ?, ?, ?, ?, 'reserved')
    `;
    db.query(insertSql, [name, phone, doctor_id, appointment_time, problem], (err) => {
      if (err) {
        return res.status(500).json({ error: 'خطا در ثبت رزرو' });
      }
      res.json({ success: true });
    });
  });
});

// لیست تمام رزروها
app.get('/api/reservations', (req, res) => {
  const sql = `
    SELECT 
      appointments.id,
      appointments.patient_name,
      appointments.phone,
      appointments.appointment_time,
      appointments.status,
      appointments.problem,
      doctors.name AS doctor_name
    FROM appointments
    JOIN doctors ON appointments.doctor_id = doctors.id
    ORDER BY appointments.appointment_time
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// تغییر وضعیت رزرو
app.put('/api/reservations/:id/status', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const validStatuses = ['reserved', 'visited', 'cancelled'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: 'وضعیت نامعتبر است' });
  }

  db.query('UPDATE appointments SET status = ? WHERE id = ?', [status, id], (err) => {
    if (err) return res.status(500).send(err);
    res.json({ success: true });
  });
});

// گرفتن لیست خدمات
app.get('/api/services', (req, res) => {
  const sql = `SELECT * FROM services`;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// باید بعد از تنظیمات multer بیاید
app.post('/api/services', upload.single('image'), (req, res) => {
  const { title } = req.body;
  if (!req.file) {
    return res.status(400).json({ error: 'Image is required' });
  }

  const image_url = `uploads/services/${req.file.filename}`;
  const sql = 'INSERT INTO services (title, image_url) VALUES (?, ?)';
  db.query(sql, [title, image_url], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ success: true });
  });
});

// حذف سرویس
app.delete('/api/services/:id', (req, res) => {
  const id = req.params.id;
  const sql = 'DELETE FROM services WHERE id = ?';
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).send(err);
    res.sendStatus(200);
  });
});

// آپدیت عکس سرویس

// تنظیمات آپلود


app.put('/api/services/:id/image', upload.single('image'), (req, res) => {
  const id = req.params.id;
  const image_url = `uploads/services/${req.file.filename}`;
  const sql = 'UPDATE services SET image_url = ? WHERE id = ?';
  db.query(sql, [image_url, id], (err, result) => {
    if (err) return res.status(500).send(err);
    res.sendStatus(200);
  });
});

app.put('/api/services/:id', (req, res) => {
  const { title } = req.body;
  const id = req.params.id;
  const sql = 'UPDATE services SET title = ? WHERE id = ?';
  db.query(sql, [title, id], (err, result) => {
    if (err) return res.status(500).send(err);
    res.sendStatus(200);
  });
});

app.delete('/api/reservations/:id', (req, res) => {
  const id = req.params.id;
  db.query('DELETE FROM appointments WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json({ error: 'خطا در حذف رزرو' });
    res.json({ success: true });
  });
});

// راه‌اندازی سرور
app.listen(3006, () => {
  console.log('✅ API Server started on port 3006');
});
