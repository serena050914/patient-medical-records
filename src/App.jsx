import React from 'react';
import './App.css';
import Search from './components/Search';
import Records from './components/Records';

const title = "Patient Medical Records";

// 환자 ID 목록 (순환을 위해)
const PATIENT_IDS = [1, 2, 3];

function App() {
  const [currentPatientId, setCurrentPatientId] = React.useState(null);

  const handleShowPatient = (patientId) => {
    // TODO: 선택된 환자 ID로 state 업데이트
    // patientId를 사용하여 currentPatientId state를 설정하세요
  };

  const handleNextPatient = () => {
    // TODO: 다음 환자로 이동 (마지막 환자이면 첫 번째로 순환)
    // 힌트:
    // 1. PATIENT_IDS에서 현재 환자의 index를 찾습니다
    // 2. 다음 index를 계산합니다 (% 연산자 사용)
    // 3. 다음 환자의 ID로 state를 업데이트합니다
  };

  return (
    <div className="App">
      <h1>{title}</h1>
      <div className="content">
        <Search onShowPatient={handleShowPatient} />
        <Records 
          patientId={currentPatientId} 
          onNext={handleNextPatient} 
        />
      </div>
    </div>
  );
}

export default App;
