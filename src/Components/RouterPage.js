import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Login from './Login';
import Registeration from './Registeration';
import Dashboard from './Dashboard';

function RouterPage() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/registration" element={<Registeration />} />
      <Route path="/adminDashboard" element={<Dashboard />} />
    </Routes>
  );
}

export default RouterPage;
