import React from 'react';
import Search from './components/Search';
import Records from './components/Records';
import medicalRecords from './medicalRecords';
import './App.css';

function App() {
  const [currentPatient, setCurrentPatient] = React.useState(null);

  const handleShow = (patient) => {
    setCurrentPatient(patient);
  };

  const handleNext = () => {
    if (!currentPatient) return;

    const currentIndex = medicalRecords.findIndex(p => p.id === currentPatient.id);
    const nextIndex = (currentIndex + 1) % medicalRecords.length;
    setCurrentPatient(medicalRecords[nextIndex]);
  };

  return (
    <div className="App">
      <h1>환자 의료 기록</h1>
      <Search onShow={handleShow} />
      <Records patient={currentPatient} onNext={handleNext} />
    </div>
  );
}

export default App;
