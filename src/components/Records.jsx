import React from 'react';
import medicalRecords from '../medicalRecords';

function Records({ patientId, onNext }) {
  // TODO: patientId를 사용하여 medicalRecords에서 해당 환자 찾기
  // const patient = medicalRecords.find(...);
  const patient = null; // TODO: 이 줄을 수정하여 실제 환자를 찾으세요
  
  return (
    <div className="patient-profile-container" id="profile-view">
      <div className="layout-row justify-content-center">
        <div id="patient-profile" data-testid="patient-profile" className="mx-auto">
          {/* TODO: patient가 있으면 patient.name, patient.dob, patient.height 표시 */}
          {/* TODO: patient가 없으면 플레이스홀더 텍스트 표시 */}
          <h4 id="patient-name">{patient ? patient.name : "Patient Name"}</h4>
          <h5 id="patient-dob">DOB: {patient ? patient.dob : "Patient DOB"}</h5>
          <h5 id="patient-height">Height: {patient ? patient.height : "Patient Height"}</h5>
        </div>
        <button 
          className="mt-10 mr-10" 
          data-testid="next-btn"
          onClick={onNext}
        >
          Next
        </button>
      </div>

      <table id="patient-records-table">
        <thead id="table-header">
          <tr>
            <th>SL</th>
            <th>Date</th>
            <th>Diagnosis</th>
            <th>Weight</th>
            <th>Doctor</th>
          </tr>
        </thead>
        <tbody id="table-body" data-testid="patient-table">
          {/* TODO: patient가 있고 patient.records가 있으면 map하여 각 행 표시 */}
          {/* TODO: patient가 없으면 빈 행 표시 */}
          {patient && patient.records ? (
            patient.records.map((record, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{record.date}</td>
                <td>{record.diagnosis}</td>
                <td>{record.weight}</td>
                <td>{record.doctor}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Records;
