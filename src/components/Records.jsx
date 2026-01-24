import React from 'react';
import { fetchPatientWithRecords } from '../api/patients';

function Records({ patientId, onNext }) {
  const [patient, setPatient] = React.useState(null);
  const [records, setRecords] = React.useState([]);
  const [loading, setLoading] = React.useState(false);

  // TODO: patientId가 변경될 때마다 환자 정보와 의료 기록 불러오기
  React.useEffect(() => {
    if (!patientId) {
      setPatient(null);
      setRecords([]);
      return;
    }

    // TODO: fetchPatientWithRecords() API 호출하여 데이터 가져오기
    // 힌트:
    // const loadPatientData = async () => {
    //   try {
    //     setLoading(true);
    //     const data = await fetchPatientWithRecords(patientId);
    //     setPatient(data.patient);
    //     setRecords(data.records);
    //   } catch (error) {
    //     console.error('환자 데이터 로드 실패:', error);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // loadPatientData();

    // 임시: medicalRecords 사용 (API 구현 후 제거)
    import('../medicalRecords').then(module => {
      const foundPatient = module.default.find(p => p.id === patientId);
      if (foundPatient) {
        setPatient(foundPatient);
        setRecords(foundPatient.records || []);
      }
    });
  }, [patientId]);
  
  return (
    <div className="patient-profile-container" id="profile-view">
      <div className="layout-row justify-content-center">
        <div id="patient-profile" data-testid="patient-profile" className="mx-auto">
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
          {loading ? (
            <tr>
              <td colSpan="5" style={{ textAlign: 'center' }}>Loading...</td>
            </tr>
          ) : records && records.length > 0 ? (
            records.map((record, index) => (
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
