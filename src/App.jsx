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
    // 선택된 환자 ID로 state 업데이트
    setCurrentPatientId(patientId);
  };

  const handleNextPatient = () => {
    // currentPatientId가 아직 없으면 첫 환자로
    if (!currentPatientId) {
      setCurrentPatientId(PATIENT_IDS[0]);
      return;
    }

    // 다음 환자로 이동 (마지막 환자이면 첫 번째로 순환)
    const currentIndex = PATIENT_IDS.indexOf(currentPatientId);
    const safeIndex = currentIndex === -1 ? 0 : currentIndex;
    const nextIndex = (safeIndex + 1) % PATIENT_IDS.length;
    setCurrentPatientId(PATIENT_IDS[nextIndex]);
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
