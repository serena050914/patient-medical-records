import express from 'express';
import cors from 'cors';
import { db } from './db.js';

const app = express();
const PORT = 5000;

// 미들웨어
app.use(cors());
app.use(express.json());

// GET /api/patients - 모든 환자 목록 조회
// SELECT id, name, dob, height FROM patients
app.get('/api/patients', (req, res) => {
  const sql = 'SELECT id, name, dob, height FROM patients';

  db.all(sql, [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// GET /api/patients/:id - 특정 환자 정보 조회
// WHERE id = ?
app.get('/api/patients/:id', (req, res) => {
  const { id } = req.params;
  const sql = 'SELECT id, name, dob, height FROM patients WHERE id = ?';

  db.get(sql, [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (!row) {
      res.status(404).json({ error: 'Patient not found' });
      return;
    }
    res.json(row);
  });
});

// GET /api/patients/:id/records - 특정 환자의 의료 기록 조회
// WHERE patient_id = ? ORDER BY date DESC
app.get('/api/patients/:id/records', (req, res) => {
  const { id } = req.params;
  const sql =
    'SELECT id, patient_id, date, diagnosis, weight, doctor FROM medical_records WHERE patient_id = ? ORDER BY date DESC';

  db.all(sql, [id], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// 서버 시작
app.listen(PORT, () => {
  console.log(`🚀 서버가 http://localhost:${PORT} 에서 실행 중입니다`);
});
