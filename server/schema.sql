-- 환자 테이블
CREATE TABLE IF NOT EXISTS patients (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  dob TEXT NOT NULL,
  height TEXT NOT NULL
);

-- 의료 기록 테이블
CREATE TABLE IF NOT EXISTS medical_records (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  patient_id INTEGER NOT NULL,
  date TEXT NOT NULL,
  diagnosis TEXT NOT NULL,
  weight TEXT NOT NULL,
  doctor TEXT NOT NULL,
  FOREIGN KEY (patient_id) REFERENCES patients(id)
);

-- 샘플 환자 데이터
INSERT INTO patients (name, dob, height) VALUES 
  ('John Oliver', '12-12-1993', '6.1ft'),
  ('Bob Martin', '02-03-1989', '5.9ft'),
  ('Alice Williams', '18-07-1995', '5.6ft');

-- 샘플 의료 기록 데이터
INSERT INTO medical_records (patient_id, date, diagnosis, weight, doctor) VALUES 
  -- John Oliver의 기록
  (1, '12-10-2019', 'Viral Infection', '85.3kg', 'Dr. Alok Kumar'),
  (1, '10-08-2019', 'Diabetes', '84.8kg', 'Dr. Matheus'),
  -- Bob Martin의 기록
  (2, '15-11-2019', 'Fever', '75.5kg', 'Dr. Christopher'),
  (2, '22-09-2019', 'Hypertension', '76.2kg', 'Dr. Alok Kumar'),
  -- Alice Williams의 기록
  (3, '08-12-2019', 'Migraine', '62.3kg', 'Dr. Sarah Johnson'),
  (3, '20-10-2019', 'Allergy', '61.8kg', 'Dr. Matheus');
