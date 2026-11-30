import { Routes, Route } from 'react-router'
import { ManagerLayout } from './components/ManagerLayout.jsx'
import { ModelLayout } from './components/ModelLayout.jsx'
import { Login } from './pages/Login.jsx'
import { Navigate } from 'react-router';
import { CreateManager } from './pages/CreateManager.jsx'
import { CreateModel } from './pages/CreateModel.jsx'
import { MyJobs } from './pages/MyJobs.jsx'
import { JobList } from './pages/JobList.jsx'
import { CreateJob } from './pages/CreateJob.jsx'
import { JobModels } from './pages/JobModels.jsx'
import { AddExpense } from './pages/AddExpense.jsx'
import { JobExpenses } from './pages/JobExpenses.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/manager" element={<ManagerLayout />}>
        <Route path="jobs" element={<JobList />} />
        <Route path="jobs/new" element={<CreateJob />} />
        <Route path="jobs/:id/models" element={<JobModels />} />
        <Route path="jobs/:id/expenses" element={<JobExpenses />} />
        <Route path="models/new" element={<CreateModel />} />
        <Route path="managers/new" element={<CreateManager />} />
      </Route>

      <Route path="/model" element={<ModelLayout />}>
        <Route path="jobs" element={<MyJobs />} />
        <Route path="jobs/:id/expenses/new" element={<AddExpense />} />
      </Route>

      <Route path="*" element={<p>Page not found</p>} />
    </Routes>
  );
}
export default App;