import { useLoaderData, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { toast } from 'react-toastify';

const EditJobPage = ({ updateJob }) => {
    const job = useLoaderData();
    const navigate = useNavigate();

    const [title, setTitle] = useState(job.title);
    const [type, setType] = useState(job.type);
    const [description, setDescription] = useState(job.description);
    const [location, setLocation] = useState(job.location);
    const [salary, setSalary] = useState(job.salary);
    const [company, setCompany] = useState(job.company.name);
    const [companyDescription, setCompanyDescription] = useState(job.company.description);
    const [contactEmail, setContactEmail] = useState(job.company.contactEmail);
    const [contactPhone, setContactPhone] = useState(job.company.contactPhone);

    const submitForm = (e) => {
        e.preventDefault();

        const updatedJob = {
            id: job.id,
            title,
            type,
            description,
            location,
            salary,
            company: {
                name: company,
                description: companyDescription,
                contactEmail,
                contactPhone,
            },
        };

        updateJob(updatedJob);

        toast.success('Job Updated Successfully');

        navigate(`/jobs/${job.id}`);
    };

    return (
        <section className='bg-indigo-50'>
            <div className='container m-auto max-w-2xl py-24'>
                <div className='bg-white px-6 py-8 mb-4 shadow-md rounded-md border m-4 md:m-0'>
                    <form onSubmit={submitForm}>
                        <h2 className='text-3xl text-center font-semibold mb-6'>Edit Job</h2>

                        <div className='mb-4'>
                            <label className='block text-gray-700 font-bold mb-2'>Job Title</label>
                            <input
                                type='text'
                                className='border rounded w-full py-2 px-3'
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                            />
                        </div>

                        <div className='mb-4'>
                            <label className='block text-gray-700 font-bold mb-2'>Description</label>
                            <textarea
                                className='border rounded w-full py-2 px-3'
                                rows='4'
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            ></textarea>
                        </div>

                        <div>
                            <button
                                type='submit'
                                className='bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-2 px-4 rounded-full w-full'
                            >
                                Update Job
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default EditJobPage;

export const editJobLoader = async ({ params }) => {
    const res = await fetch(`http://localhost:8000/jobs/${params.id}`);
    return res.json();
};