import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import UserList from './components/UserList';
import SolarCalculator from './components/SolarCalculator';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<UserList />} />
        <Route path="/calculator" element={<SolarCalculator />} />
      </Routes>
    </Router>
  );
}

export default App;
