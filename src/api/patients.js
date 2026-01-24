// API Base URL
const API_URL = 'http://localhost:5000/api';

// TODO: 모든 환자 목록 조회
export const fetchPatients = async () => {
  // TODO: GET /api/patients 호출
  // 힌트: const response = await fetch(`${API_URL}/patients`);
  //       const data = await response.json();
  //       return data;
};

// TODO: 특정 환자 정보 및 의료 기록 조회
export const fetchPatientWithRecords = async (patientId) => {
  // TODO: 두 개의 API를 호출하여 환자 정보와 의료 기록을 가져옵니다
  // 1. GET /api/patients/:id - 환자 정보
  // 2. GET /api/patients/:id/records - 의료 기록
  // 힌트: Promise.all을 사용하여 두 요청을 동시에 처리
};
