import React from 'react';

const Records = ({ patient, onNext }) => {
  if (!patient) return null;

  return (
    <div className="records-container" data-testid="records-container">
      <table data-testid="patient-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>이름</th>
            <th>나이</th>
            <th>성별</th>
            <th>진단명</th>
            <th>담당의</th>
            <th>날짜</th>
            <th>처방</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{patient.id}</td>
            <td>{patient.name}</td>
            <td>{patient.age}</td>
            <td>{patient.gender}</td>
            <td>{patient.diagnosis}</td>
            <td>{patient.doctor}</td>
            <td>{patient.date}</td>
            <td>{patient.prescription}</td>
          </tr>
        </tbody>
      </table>
      <button onClick={onNext} data-testid="next-button">
        다음
      </button>
    </div>
  );
};

export default Records;
