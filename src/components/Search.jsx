import React from 'react';
import medicalRecords from '../medicalRecords';

function Search({ onShowPatient }) {
  const [selectedPatientId, setSelectedPatientId] = React.useState("0");

  const handleShowClick = () => {
    // TODO: Show 버튼 클릭 로직 구현
    // 요구사항:
    // 1. selectedPatientId가 "0"이면 alert("Please select a patient name") 표시
    // 2. 선택된 환자가 있으면 onShowPatient(Number(selectedPatientId)) 호출
  };
  
  return (
    <div className="layout-row align-items-baseline select-form-container">
      <div className="select">
        <select 
          data-testid="patient-name" 
          value={selectedPatientId}
          onChange={(e) => setSelectedPatientId(e.target.value)}
        >
          <option value="0" disabled>
            Select Patient
          </option>
          {medicalRecords.map((patient) => (
            <option key={patient.id} value={patient.id}>
              {patient.name}
            </option>
          ))}
        </select>
      </div>

      <button type="submit" data-testid="show" onClick={handleShowClick}>
        Show
      </button>
    </div>
  );
}

export default Search;
