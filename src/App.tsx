import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './App.css';
import CreateButton from './components/Button';
import Dashboard from './components/Dashboard';
import LoginForm from './components/Login';
import ProtectedRoute from './protected/ProtectedRoute';

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<LoginForm />} />
        <Route path='/button' element={<CreateButton />} />
        <Route
          path='/dashboard'
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
