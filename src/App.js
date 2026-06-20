import './App.css';
import RouterPage from './Components/RouterPage';
import { BrowserRouter } from 'react-router-dom';  // Don't forget to import BrowserRouter
import Sidebar from './Components/Sidebar';

function App() {
  return (
    <BrowserRouter>
      <RouterPage />
    </BrowserRouter>
  );
}

export default App;
