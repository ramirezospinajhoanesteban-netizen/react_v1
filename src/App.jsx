import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider
} from 'react-router-dom';

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import JobsPages from './pages/JobsPages';
import NotfoundPage from './pages/NotfoundPage';
import JobPage, { jobLoader } from './pages/JobPage';
import AddJobPage from './pages/AddJobPage';
import EditJobPage, { editJobLoader } from './pages/EditJobpage';

const App = () => {

  // ✅ CREATE
  const addJob = async (newJob) => {
    const res = await fetch('http://localhost:8000/jobs', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newJob),
    });

    return;
  };

  // ✅ DELETE
  const deleteJob = async (id) => {
    try {
      const res = await fetch(`http://localhost:8000/jobs/${id}`, {
        method: 'DELETE',
      });

      if (!res.ok) {
        throw new Error('Failed to delete job');
      }
    } catch (error) {
      console.error(error);
    }
  };

  // ✅ UPDATE
  const updateJob = async (updatedJob) => {
    await fetch(`http://localhost:8000/jobs/${updatedJob.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedJob),
    });
  };

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path='jobs' element={<JobsPages />} />

        {/* CREATE */}
        <Route
          path='add-job'
          element={<AddJobPage addJobSubmit={addJob} />}
        />

        {/* UPDATE */}
        <Route
          path='edit-job/:id'
          element={<EditJobPage updateJob={updateJob} />}
          loader={editJobLoader}
        />

        {/* READ + DELETE */}
        <Route
          path='jobs/:id'
          element={<JobPage deleteJob={deleteJob} />}
          loader={jobLoader}
        />

        <Route path='*' element={<NotfoundPage />} />
      </Route>
    )
  );

  return (
    <>
      <ToastContainer position="top-right" />
      <RouterProvider router={router} />
    </>
  );
};

export default App;