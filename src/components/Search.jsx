import React from 'react';
import medicalRecords from '../medicalRecords';

const Search = ({ onShow }) => {
  const [selectedPatient, setSelectedPatient] = React.useState('');

  const handleShow = () => {
    if (!selectedPatient) {
      alert('환자를 선택해주세요');
      return;
    }
    const patient = medicalRecords.find(p => p.name === selectedPatient);
    if (patient) {
      onShow(patient);
    }
  };

  return (
    <div className="search-container">
      <select 
        value={selectedPatient} 
        onChange={(e) => setSelectedPatient(e.target.value)}
        data-testid="patient-select"
      >
        <option value="" disabled>환자 선택</option>
        {medicalRecords.map((patient) => (
          <option key={patient.id} value={patient.name}>
            {patient.name}
          </option>
        ))}
      </select>
      <button onClick={handleShow} data-testid="show-button">
        조회
      </button>
    </div>
  );
};

export default Search;
