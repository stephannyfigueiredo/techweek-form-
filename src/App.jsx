import { ToastContainer } from 'react-toastify';
import FormInscricao from './components/FormInscricao';
import './App.css';

export default function App() {
  return (
    <main className="pagina">
      <header>
        <h1>TechWeek 2026</h1>
        <p>Inscrição para as trilhas de desenvolvimento</p>
      </header>
      <FormInscricao />
      <ToastContainer position="top-right" autoClose={3000} theme="colored" newestOnTop />
    </main>
  );
}
