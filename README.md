# 환자 의료 기록

## 문제 설명

환자의 의료 기록을 조회하고 탐색할 수 있는 "Patient Medical Records" React 애플리케이션을 만듭니다. 구현한 코드는 제공된 모든 테스트를 통과해야 합니다.

## 요구사항

### 1. 컴포넌트 구조
애플리케이션은 두 개의 컴포넌트로 구성됩니다:
- **Search**: 드롭다운 선택 메뉴와 "Show" 버튼을 포함
- **Records**: 선택된 환자의 프로필과 의료 기록을 테이블로 표시하며, "Next" 버튼으로 다음 환자로 이동

### 2. 드롭다운 메뉴
- Search 컴포넌트는 `medicalRecords.js`의 환자 이름으로 채워진 드롭다운 메뉴를 가져야 함
- 기본적으로 "Select Patient"가 표시되며 `disabled` 속성이 있어야 함

### 3. 초기 상태
- 애플리케이션이 처음 로드될 때, Records 컴포넌트는 **보이지만** 빈 데이터(플레이스홀더)로 표시됨
- 환자 이름, DOB, Height는 플레이스홀더 텍스트 표시
- 테이블은 빈 행으로 표시

### 4. Show 버튼 기능
- 환자를 선택하지 않고 "Show"를 클릭하면 `"Please select a patient name"` 메시지가 포함된 alert이 표시되어야 함
- 환자를 선택한 후 "Show"를 클릭하면 해당 환자의 상세 정보와 의료 기록이 표시되어야 함

### 5. Next 버튼 기능
- "Next" 버튼을 클릭하면 ID 순서에 따라 다음 환자의 의료 기록이 표시되어야 함
- 마지막 환자의 기록이 표시된 상태에서 "Next"를 클릭하면 첫 번째 환자로 순환해야 함

### 6. Records 컴포넌트 구조
환자 프로필:
- Patient Name (환자 이름)
- DOB (생년월일)
- Height (키)

의료 기록 테이블:
- SL (번호)
- Date (날짜)
- Diagnosis (진단명)
- Weight (체중)
- Doctor (담당의)

## Sample Interaction

**초기 상태**
- 드롭다운 메뉴에 "Select Patient"가 표시됨
- Records 컴포넌트가 보이지만 빈 플레이스홀더 데이터로 표시됨
- Next 버튼이 보임

**사용자 동작 1**
- 사용자가 드롭다운에서 환자를 선택하지 않고 "Show"를 클릭
- "Please select a patient name" alert이 표시됨

**사용자 동작 2**
- 사용자가 드롭다운에서 환자를 선택하고 "Show"를 클릭
- 선택한 환자의 프로필(이름, DOB, Height)과 의료 기록이 테이블에 표시됨

**사용자 동작 3**
- 사용자가 "Next" 버튼을 클릭
- 다음 환자의 정보와 기록이 표시됨

**사용자 동작 4**
- 마지막 환자에서 "Next" 버튼을 클릭
- 첫 번째 환자로 순환됨

## 설치 및 실행

### 의존성 설치
```bash
npm install
npx playwright install
```

### 개발 서버 실행
```bash
npm run dev
```
브라우저에서 http://localhost:3000 으로 접속

### 테스트 실행
```bash
npm test
```

### UI 모드로 테스트 실행
```bash
npm run test:ui
```

### 헤드 모드로 테스트 실행 (브라우저 보이기)
```bash
npm run test:headed
```

## 프로젝트 구조

```
patient-medical-records/
├── src/
│   ├── components/
│   │   ├── Search.jsx       # TODO: 환자 검색 컴포넌트 구현
│   │   └── Records.jsx      # TODO: 환자 기록 표시 컴포넌트 구현
│   ├── medicalRecords.js    # 환자 데이터 (제공됨)
│   ├── App.jsx              # TODO: 메인 App 컴포넌트 구현
│   ├── App.css              # 스타일 (제공됨)
│   └── main.jsx             # 진입점 (제공됨)
├── tests/
│   └── medical-records.spec.js  # Playwright 테스트 케이스
├── index.html
├── package.json
├── vite.config.js
└── playwright.config.js
```

## 구현해야 할 부분 (TODO)

### 1. App.jsx
```javascript
const handleShowPatient = (patientId) => {
  // setCurrentPatientId(patientId); 구현
};

const handleNextPatient = () => {
  // 1. 현재 환자의 index 찾기
  // 2. 다음 index 계산 (순환)
  // 3. 다음 환자 ID로 state 업데이트
};
```

### 2. Search.jsx
```javascript
const handleShowClick = () => {
  // 1. selectedPatientId가 "0"이면 alert 표시
  // 2. 아니면 onShowPatient(Number(selectedPatientId)) 호출
};
```

### 3. Records.jsx
```javascript
const patient = null
// 이 한 줄만 구현하면 됩니다!
```

## 과제 목표

Search, Records, App 컴포넌트를 구현하여 모든 테스트를 통과하세요.
