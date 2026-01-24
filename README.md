# 환자 의료 기록 챌린지 (풀스택)

## 문제 설명

React + Express + SQLite3를 사용하여 환자의 의료 기록을 조회하고 탐색할 수 있는 풀스택 애플리케이션을 만듭니다.

이 프로젝트에서는:
- **프론트엔드**: React로 UI 구현 및 API 호출
- **백엔드**: Express로 REST API 구현
- **데이터베이스**: SQLite3로 환자 데이터 관리

## 📋 요구사항

### 프론트엔드
1. **Search 컴포넌트**: 환자 선택 드롭다운과 Show 버튼
2. **Records 컴포넌트**: 환자 프로필과 의료 기록 테이블
3. **API 연동**: 백엔드 API를 호출하여 데이터 표시

### 백엔드
1. **데이터베이스**: SQLite3로 환자 및 의료 기록 저장
2. **REST API**: 
   - `GET /api/patients` - 모든 환자 목록
   - `GET /api/patients/:id` - 특정 환자 정보
   - `GET /api/patients/:id/records` - 특정 환자의 의료 기록

### 데이터베이스 스키마

**patients 테이블**
```sql
CREATE TABLE patients (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  dob TEXT NOT NULL,
  height TEXT NOT NULL
);
```

```sql
CREATE TABLE medical_records (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  patient_id INTEGER NOT NULL,
  date TEXT NOT NULL,
  diagnosis TEXT NOT NULL,
  weight TEXT NOT NULL,
  doctor TEXT NOT NULL,
  FOREIGN KEY (patient_id) REFERENCES patients(id)
);
```

## 🚀 설치 및 실행

### 의존성 설치
```bash
npm install
```

### 개발 서버 실행 (프론트엔드 + 백엔드 동시 실행)
```bash
npm run dev
```

- 프론트엔드: http://localhost:3000
- 백엔드 API: http://localhost:5000

### 개별 실행
```bash
# 프론트엔드만
npm run client

# 백엔드만
npm run server
```

### 테스트 실행
```bash
npm test
```

## 📂 프로젝트 구조

```
patient-medical-records/
├── src/                    # 프론트엔드
│   ├── components/
│   │   ├── Search.jsx      # 70% 구현됨 - TODO: API 호출
│   │   └── Records.jsx     # 70% 구현됨 - TODO: API 호출
│   ├── api/
│   │   └── patients.js     # TODO: API 함수 구현
│   ├── App.jsx             # 80% 구현됨
│   └── medicalRecords.js   # 임시 데이터 (API 연동 후 제거)
├── server/                 # 백엔드
│   ├── server.js           # TODO: API 라우트 구현
│   ├── db.js               # ✅ DB 연결 완성
│   └── schema.sql          # ✅ DB 스키마 참고용
├── tests/
│   └── medical-records.spec.js
└── package.json
```

## ✅ 구현 상태

### 프론트엔드
- ✅ UI 구조 완성
- ✅ State 관리 구조
- ✅ Props 연결
- ❌ API 호출 (TODO)

### 백엔드
- ✅ Express 서버 구조
- ✅ SQLite3 DB 연결
- ✅ 테이블 자동 생성
- ✅ 샘플 데이터 삽입
- ❌ API 엔드포인트 (TODO)

## 📝 구현해야 할 부분

### 1️⃣ 백엔드 API (server/server.js)

```javascript
// TODO 1: 모든 환자 목록 조회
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

// TODO 2: 특정 환자 정보 조회
app.get('/api/patients/:id', (req, res) => {
  const sql = 'SELECT * FROM patients WHERE id = ?';
  // db.get() 사용
});

// TODO 3: 환자의 의료 기록 조회
app.get('/api/patients/:id/records', (req, res) => {
  const sql = 'SELECT * FROM medical_records WHERE patient_id = ? ORDER BY date DESC';
  // db.all() 사용
});
```

### 2️⃣ 프론트엔드 API 함수 (src/api/patients.js)

```javascript
// TODO 1: 환자 목록 가져오기
export const fetchPatients = async () => {
  const response = await fetch(`${API_URL}/patients`);
  return await response.json();
};

// TODO 2: 환자 정보 + 의료 기록 가져오기
export const fetchPatientWithRecords = async (patientId) => {
  const [patientRes, recordsRes] = await Promise.all([
    fetch(`${API_URL}/patients/${patientId}`),
    fetch(`${API_URL}/patients/${patientId}/records`)
  ]);
  
  const patient = await patientRes.json();
  const records = await recordsRes.json();
  
  return { patient, records };
};
```

### 3️⃣ 프론트엔드 컴포넌트

**Search.jsx - useEffect 부분**
```javascript
React.useEffect(() => {
  const loadPatients = async () => {
    try {
      const data = await fetchPatients();
      setPatients(data);
    } catch (error) {
      console.error('환자 목록 로드 실패:', error);
    } finally {
      setLoading(false);
    }
  };
  loadPatients();
}, []);
```

**Records.jsx - useEffect 부분**
```javascript
React.useEffect(() => {
  if (!patientId) return;
  
  const loadPatientData = async () => {
    try {
      setLoading(true);
      const data = await fetchPatientWithRecords(patientId);
      setPatient(data.patient);
      setRecords(data.records);
    } catch (error) {
      console.error('환자 데이터 로드 실패:', error);
    } finally {
      setLoading(false);
    }
  };
  loadPatientData();
}, [patientId]);
```

### 4️⃣ App.jsx 핸들러

```javascript
const handleShowPatient = (patientId) => {
  setCurrentPatientId(patientId);
};

const handleNextPatient = () => {
  const currentIndex = PATIENT_IDS.indexOf(currentPatientId);
  const nextIndex = (currentIndex + 1) % PATIENT_IDS.length;
  setCurrentPatientId(PATIENT_IDS[nextIndex]);
};
```

## 🎯 학습 목표

1. **SQL 작성**: SELECT 쿼리 작성 (WHERE, ORDER BY)
2. **REST API**: Express로 CRUD API 엔드포인트 구현
3. **비동기 처리**: async/await, Promise.all 사용
4. **API 연동**: fetch로 백엔드 데이터 가져오기
5. **풀스택 통합**: 프론트엔드-백엔드 연결

## 🏆 과제 목표

백엔드 API를 구현하고, 프론트엔드에서 API를 호출하여 모든 테스트를 통과하세요!

**구현 순서**:
1. 백엔드 API 3개 구현 (server.js)
2. API 호출 함수 2개 구현 (api/patients.js)
3. 프론트엔드 컴포넌트에서 API 연동
4. App.jsx 핸들러 완성

Good luck! 🚀
