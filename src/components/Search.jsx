import React from 'react';
import { fetchPatients } from '../api/patients';

function Search({ onShowPatient }) {
  const [selectedPatientId, setSelectedPatientId] = React.useState("0");
  const [patients, setPatients] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  // 컴포넌트 마운트 시 환자 목록 불러오기
  React.useEffect(() => {
    const loadPatients = async () => {
      try {
        const data = await fetchPatients();
        setPatients(data);
      } catch (error) {
        console.error('환자 목록 로드 실패:', error);
        setPatients([]);
      } finally {
        setLoading(false);
      }
    };

    loadPatients();
  }, []);

  const handleShowClick = () => {
    // 1) 미선택이면 알림
    if (selectedPatientId === "0") {
      alert("Please select a patient name");
      return;
    }
    // 2) 선택된 환자면 콜백 호출
    onShowPatient(Number(selectedPatientId));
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
