// API Base URL
const API_URL = 'http://localhost:5000/api';

// 모든 환자 목록 조회
export const fetchPatients = async () => {
  const response = await fetch(`${API_URL}/patients`);
  if (!response.ok) {
    throw new Error(`Failed to fetch patients: ${response.status}`);
  }
  return await response.json();
};

// 특정 환자 정보 및 의료 기록 조회
export const fetchPatientWithRecords = async (patientId) => {
  const [patientRes, recordsRes] = await Promise.all([
    fetch(`${API_URL}/patients/${patientId}`),
    fetch(`${API_URL}/patients/${patientId}/records`)
  ]);

  if (!patientRes.ok) {
    throw new Error(`Failed to fetch patient: ${patientRes.status}`);
  }
  if (!recordsRes.ok) {
    throw new Error(`Failed to fetch records: ${recordsRes.status}`);
  }

  const patient = await patientRes.json();
  const records = await recordsRes.json();

  return { patient, records };
};
