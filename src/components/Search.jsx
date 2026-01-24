import React from 'react';
import { fetchPatients } from '../api/patients';

function Search({ onShowPatient }) {
  const [selectedPatientId, setSelectedPatientId] = React.useState("0");
  const [patients, setPatients] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  // TODO: 컴포넌트 마운트 시 환자 목록 불러오기
  React.useEffect(() => {
    // TODO: fetchPatients() API 호출하여 환자 목록 가져오기

    // 임시: medicalRecords 사용 (API 구현 후 제거)
    import('../medicalRecords').then(module => {
      setPatients(module.default);
      setLoading(false);
    });
  }, []);

  const handleShowClick = () => {
    // TODO: Show 버튼 클릭 로직 구현
    // 요구사항:
    // 1. selectedPatientId가 "0"이면 alert("Please select a patient name") 표시
    // 2. 선택된 환자가 있으면 onShowPatient(Number(selectedPatientId)) 호출
  };

  if (loading) {
    return <div className="layout-row align-items-baseline select-form-container">Loading...</div>;
  }
  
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
          {patients.map((patient) => (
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
