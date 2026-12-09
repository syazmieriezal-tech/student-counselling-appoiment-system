import { useEffect, useState } from 'react';

import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import AdminAppointmentCard from '../components/AdminAppointmentCard.jsx';
import AppointmentCardSkeleton from '../components/AppointmentCardSkeleton.jsx';
import ErrorBoundary from '../components/ErrorBoundary.jsx';

import { appointmentService } from '../services/appointmentService.js';

function AdminDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [profiles, setProfiles] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [profileError, setProfileError] = useState('');

  const [sortBy, setSortBy] = useState('faculty');
  const [sortDirection, setSortDirection] = useState('asc');

  useEffect(() => {
    let ignore = false;

    const loadData = async () => {
      try {
        const data = await appointmentService.getAdminAppointments('Pending');

        if (!ignore) {
          setAppointments(data.appointments);
        }
      } catch (err) {
        if (!ignore) {
          setError(
            err.response?.data?.message ||
            'Unable to load appointments.'
          );
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    const loadProfiles = async () => {
      try {
        const data = await appointmentService.getStudentProfiles();

        if (!ignore) {
          setProfiles(data.profiles || []);
        }
      } catch (err) {
        if (!ignore) {
          setProfileError(
            err.response?.data?.message ||
            'Unable to load student profiles.'
          );
        }
      }
    };

    loadData();
    loadProfiles();

    return () => {
      ignore = true;
    };
  }, []);

  // Sorting function
  const sortedProfiles = [...profiles].sort((a, b) => {
    const first = String(a[sortBy] || '').toLowerCase();
    const second = String(b[sortBy] || '').toLowerCase();

    const result = first.localeCompare(
      second,
      undefined,
      { numeric: true }
    );

    return sortDirection === 'asc' ? result : -result;
  });

  const changeSort = (field) => {
    if (sortBy === field) {
      setSortDirection(
        sortDirection === 'asc' ? 'desc' : 'asc'
      );
    } else {
      setSortBy(field);
      setSortDirection('asc');
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">

      <Header />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">

        {/* CR-003: Student Profile Management */}

        <section className="mb-8 rounded-lg border border-gray-200 bg-white p-5 shadow-sm">

          <h1 className="mb-5 text-2xl font-semibold text-gray-900">
            Student Requester Profiles
          </h1>

          <div className="mb-4 flex flex-wrap gap-3">

            <button
              type="button"
              onClick={() => changeSort('faculty')}
              className="rounded-md border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50"
            >
              Sort by Faculty
              {sortBy === 'faculty' &&
                (sortDirection === 'asc' ? ' ↑' : ' ↓')}
            </button>

            <button
              type="button"
              onClick={() => changeSort('matric_number')}
              className="rounded-md border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50"
            >
              Sort by Matric Number
              {sortBy === 'matric_number' &&
                (sortDirection === 'asc' ? ' ↑' : ' ↓')}
            </button>

          </div>

          {profileError && (
            <p className="rounded-md bg-red-50 p-3 text-red-700">
              {profileError}
            </p>
          )}

          {!profileError && profiles.length === 0 && (
            <p className="text-sm text-gray-500">
              No student profiles found.
            </p>
          )}

          {sortedProfiles.length > 0 && (
            <div className="overflow-x-auto">

              <table className="w-full min-w-[620px] text-left text-sm">

                <thead className="border-b bg-gray-50 text-gray-600">
                  <tr>
                    <th className="px-3 py-3">Name</th>
                    <th className="px-3 py-3">Email</th>
                    <th className="px-3 py-3">Faculty</th>
                    <th className="px-3 py-3">Matric Number</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">

                  {sortedProfiles.map((student) => (
                    <tr key={student.id}>

                      <td className="px-3 py-3 font-medium text-gray-900">
                        {student.name}
                      </td>

                      <td className="px-3 py-3">
                        {student.email}
                      </td>

                      <td className="px-3 py-3">
                        {student.faculty || 'Not provided'}
                      </td>

                      <td className="px-3 py-3">
                        {student.matric_number || 'Not provided'}
                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>
          )}

        </section>

        {/* Existing Appointment Management */}

        <h2 className="mb-6 text-xl font-semibold text-gray-900">
          Pending Appointments
        </h2>

        {loading && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <AppointmentCardSkeleton />
            <AppointmentCardSkeleton />
            <AppointmentCardSkeleton />
          </div>
        )}

        {!loading && error && (
          <p className="rounded-md bg-red-50 px-4 py-3 text-red-700">
            {error}
          </p>
        )}

        {!loading && !error && appointments.length === 0 && (
          <div className="rounded-lg border border-dashed border-gray-300 bg-white p-8 text-center text-gray-500">
            There are no Pending appointments.
          </div>
        )}

        {!loading && !error && appointments.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {appointments.map((appointment) => (
              <ErrorBoundary key={appointment.id}>
                <AdminAppointmentCard appointment={appointment} />
              </ErrorBoundary>
            ))}

          </div>
        )}

      </main>

      <Footer />

    </div>
  );
}

export default AdminDashboard;
