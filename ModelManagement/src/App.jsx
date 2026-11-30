import { Routes, Route } from 'react-router'
import { ManagerLayout } from './components/ManagerLayout.jsx'
import { ModelLayout } from './components/ModelLayout.jsx'
import { Login } from './pages/Login.jsx'
import { Navigate } from 'react-router';
import { JobList } from './pages/JobList.jsx'
import { CreateJob } from './pages/CreateJob.jsx'
import { JobModels } from './pages/JobModels.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/manager" element={<ManagerLayout />}>
        <Route path="jobs" element={<JobList />} />
        <Route path="jobs/new" element={<CreateJob />} />
        <Route path="jobs/:id/models" element={<JobModels />} />
        <Route path="jobs/:id/expenses" element={<p>Expenses for job</p>} />
        <Route path="models/new" element={<p>Create new model</p>} />
        <Route path="managers/new" element={<p>Create new manager</p>} />
      </Route>

      <Route path="/model" element={<ModelLayout />}>
        <Route path="jobs" element={<p>My jobs</p>} />
        <Route path="jobs/:id/expenses/new" element={<p>Add expense to job</p>} />
      </Route>

      <Route path="*" element={<p>Page not found</p>} />
    </Routes>
  );
}
export default App;
