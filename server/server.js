import express from 'express';
import cors from 'cors';
import { db } from './db.js';

const app = express();
const PORT = 5000;

// 미들웨어
app.use(cors());
app.use(express.json());

// TODO: GET /api/patients - 모든 환자 목록 조회
// 힌트: SELECT id, name, dob, height FROM patients
app.get('/api/patients', (req, res) => {
  // TODO: SQL 쿼리 작성하여 모든 환자 조회
  // const sql = 'SELECT ...';
  // db.all(sql, [], (err, rows) => { ... });
});

// TODO: GET /api/patients/:id - 특정 환자 정보 조회
// 힌트: WHERE id = ?
app.get('/api/patients/:id', (req, res) => {
  // TODO: 특정 환자 조회 구현
  const { id } = req.params;
  // const sql = 'SELECT ...';
});

// TODO: GET /api/patients/:id/records - 특정 환자의 의료 기록 조회
// 힌트: WHERE patient_id = ? ORDER BY date DESC
app.get('/api/patients/:id/records', (req, res) => {
  // TODO: 환자의 의료 기록 조회 구현
  const { id } = req.params;
  // const sql = 'SELECT ...';
});

// 서버 시작
app.listen(PORT, () => {
  console.log(`🚀 서버가 http://localhost:${PORT} 에서 실행 중입니다`);
});
