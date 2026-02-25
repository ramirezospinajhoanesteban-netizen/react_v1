import { useLoaderData, Link, useNavigate } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';
import { toast } from 'react-toastify';

const JobPage = ({ deleteJob }) => {
    const job = useLoaderData();
    const navigate = useNavigate();

    const onDeleteClick = (jobId) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this job?'
        );

        if (!confirmDelete) return;

        deleteJob(jobId);

        toast.success('Job deleted successfully');

        navigate('/jobs');
    };

    return (
        <>
            <section>
                <div className="container m-auto py-6 px-6">
                    <Link
                        to="/jobs"
                        className="text-indigo-500 hover:text-indigo-600 flex items-center"
                    >
                        <FaArrowLeft className='mr-2' />
                        Back to Job Listings
                    </Link>
                </div>
            </section>

            <section className="bg-indigo-50">
                <div className="container m-auto py-10 px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                        <main className="md:col-span-2">
                            <div className="bg-white p-6 rounded-lg shadow-md">
                                <div className="text-gray-500 mb-4">
                                    {job.type}
                                </div>
                                <h1 className="text-3xl font-bold mb-4">
                                    {job.title}
                                </h1>
                                <p className="text-orange-700 mb-4">
                                    {job.location}
                                </p>
                            </div>

                            <div className="bg-white p-6 rounded-lg shadow-md mt-6">
                                <h3 className="text-indigo-800 text-lg font-bold mb-6">
                                    Job Description
                                </h3>
                                <p className="mb-4">{job.description}</p>

                                <h3 className="text-indigo-800 text-lg font-bold mb-2">
                                    Salary
                                </h3>
                                <p>{job.salary}</p>
                            </div>
                        </main>

                        <aside>
                            <div className="bg-white p-6 rounded-lg shadow-md">
                                <h3 className="text-xl font-bold mb-6">
                                    Company Info
                                </h3>

                                <h2 className="text-2xl">
                                    {job.company.name}
                                </h2>

                                <p className="my-2">
                                    {job.company.description}
                                </p>

                                <hr className="my-4" />

                                <p className="my-2 bg-indigo-100 p-2 font-bold">
                                    {job.company.contactEmail}
                                </p>

                                <p className="my-2 bg-indigo-100 p-2 font-bold">
                                    {job.company.contactPhone}
                                </p>
                            </div>

                            <div className="bg-white p-6 rounded-lg shadow-md mt-6">
                                <h3 className="text-xl font-bold mb-6">
                                    Manage Job
                                </h3>

                                {/* 🔥 BOTÓN EDIT */}
                                <Link
                                    to={`/edit-job/${job.id}`}
                                    className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-2 px-4 rounded-full w-full block text-center"
                                >
                                    Edit Job
                                </Link>

                                {/* 🔥 BOTÓN DELETE */}
                                <button
                                    onClick={() => onDeleteClick(job.id)}
                                    className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-full w-full mt-4"
                                >
                                    Delete Job
                                </button>
                            </div>
                        </aside>

                    </div>
                </div>
            </section>
        </>
    );
};

const jobLoader = async ({ params }) => {
    const res = await fetch(`http://localhost:8000/jobs/${params.id}`);

    if (!res.ok) {
        throw new Error('Job not found');
    }

    return res.json();
};

export { JobPage as default, jobLoader };