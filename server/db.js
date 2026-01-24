import sqlite3 from 'sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// 데이터베이스 파일 경로
const dbPath = join(__dirname, 'patients.db');

// SQLite3 데이터베이스 연결
export const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('❌ 데이터베이스 연결 실패:', err.message);
  } else {
    console.log('✅ SQLite 데이터베이스에 연결되었습니다');
    initDatabase();
  }
});

// 데이터베이스 초기화
function initDatabase() {
  // 환자 테이블 생성
  db.run(`
    CREATE TABLE IF NOT EXISTS patients (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      dob TEXT NOT NULL,
      height TEXT NOT NULL
    )
  `, (err) => {
    if (err) {
      console.error('환자 테이블 생성 실패:', err.message);
    }
  });

  // 의료 기록 테이블 생성
  db.run(`
    CREATE TABLE IF NOT EXISTS medical_records (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      patient_id INTEGER NOT NULL,
      date TEXT NOT NULL,
      diagnosis TEXT NOT NULL,
      weight TEXT NOT NULL,
      doctor TEXT NOT NULL,
      FOREIGN KEY (patient_id) REFERENCES patients(id)
    )
  `, (err) => {
    if (err) {
      console.error('의료 기록 테이블 생성 실패:', err.message);
    } else {
      insertSampleData();
    }
  });
}

// 샘플 데이터 삽입 (테이블이 비어있을 때만)
function insertSampleData() {
  db.get('SELECT COUNT(*) as count FROM patients', [], (err, row) => {
    if (err) {
      console.error('데이터 확인 실패:', err.message);
      return;
    }

    if (row.count === 0) {
      console.log('📝 샘플 데이터 삽입 중...');

      // 환자 데이터 삽입
      const patients = [
        { name: 'John Oliver', dob: '12-12-1993', height: '6.1ft' },
        { name: 'Bob Martin', dob: '02-03-1989', height: '5.9ft' },
        { name: 'Alice Williams', dob: '18-07-1995', height: '5.6ft' }
      ];

      patients.forEach((patient, index) => {
        db.run(
          'INSERT INTO patients (name, dob, height) VALUES (?, ?, ?)',
          [patient.name, patient.dob, patient.height],
          function(err) {
            if (err) {
              console.error('환자 데이터 삽입 실패:', err.message);
            }
          }
        );
      });

      // 의료 기록 데이터 삽입
      const records = [
        // John Oliver의 기록
        { patient_id: 1, date: '12-10-2019', diagnosis: 'Viral Infection', weight: '85.3kg', doctor: 'Dr. Alok Kumar' },
        { patient_id: 1, date: '10-08-2019', diagnosis: 'Diabetes', weight: '84.8kg', doctor: 'Dr. Matheus' },
        // Bob Martin의 기록
        { patient_id: 2, date: '15-11-2019', diagnosis: 'Fever', weight: '75.5kg', doctor: 'Dr. Christopher' },
        { patient_id: 2, date: '22-09-2019', diagnosis: 'Hypertension', weight: '76.2kg', doctor: 'Dr. Alok Kumar' },
        // Alice Williams의 기록
        { patient_id: 3, date: '08-12-2019', diagnosis: 'Migraine', weight: '62.3kg', doctor: 'Dr. Sarah Johnson' },
        { patient_id: 3, date: '20-10-2019', diagnosis: 'Allergy', weight: '61.8kg', doctor: 'Dr. Matheus' }
      ];

      records.forEach(record => {
        db.run(
          'INSERT INTO medical_records (patient_id, date, diagnosis, weight, doctor) VALUES (?, ?, ?, ?, ?)',
          [record.patient_id, record.date, record.diagnosis, record.weight, record.doctor],
          function(err) {
            if (err) {
              console.error('의료 기록 삽입 실패:', err.message);
            }
          }
        );
      });

      console.log('✅ 샘플 데이터 삽입 완료');
    }
  });
}
