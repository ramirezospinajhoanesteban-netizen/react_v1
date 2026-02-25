import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const AddJobPage = ({ addJobSubmit }) => {
    const [title, setTitle] = useState('');
    const [type, setType] = useState('Full-Time');
    const [location, setLocation] = useState('');
    const [description, setDescription] = useState('');
    const [salary, setSalary] = useState('Under $50K');
    const [companyName, setCompanyName] = useState('');
    const [companyDescription, setCompanyDescription] = useState('');
    const [contactEmail, setContactEmail] = useState('');
    const [contactPhone, setContactPhone] = useState('');

    const navigate = useNavigate();

    const submitForm = (e) => {
        e.preventDefault();

        const newJob = {
            title,
            type,
            location,
            description,
            salary,
            company: {
                name: companyName,
                description: companyDescription,
                contactEmail,
                contactPhone,
            },
        };

        addJobSubmit(newJob);
        toast.success('Job Added Successfully');
        navigate('/jobs');
    };

    return (
        <section className="bg-indigo-50 min-h-screen flex items-center">
            <div className="mx-auto w-full max-w-2xl px-4">
                <div className="bg-white p-8 shadow-lg rounded-xl border">
                    <form onSubmit={submitForm}>
                        <h2 className="text-3xl text-center font-bold mb-8">
                            Add Job
                        </h2>

                        {/* Job Type */}
                        <div className="mb-5">
                            <label htmlFor="type" className="block font-semibold mb-2">
                                Job Type
                            </label>
                            <select
                                id="type"
                                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                value={type}
                                onChange={(e) => setType(e.target.value)}
                            >
                                <option>Full-Time</option>
                                <option>Part-Time</option>
                                <option>Remote</option>
                                <option>Internship</option>
                            </select>
                        </div>

                        {/* Title */}
                        <div className="mb-5">
                            <label className="block font-semibold mb-2">
                                Job Listing Name
                            </label>
                            <input
                                type="text"
                                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                placeholder="eg. Beautiful Apartment In Miami"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                            />
                        </div>

                        {/* Description */}
                        <div className="mb-5">
                            <label className="block font-semibold mb-2">
                                Description
                            </label>
                            <textarea
                                rows="4"
                                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                placeholder="Add job duties, expectations, requirements..."
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            />
                        </div>

                        {/* Salary */}
                        <div className="mb-5">
                            <label className="block font-semibold mb-2">
                                Salary
                            </label>
                            <select
                                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                value={salary}
                                onChange={(e) => setSalary(e.target.value)}
                            >
                                <option>Under $50K</option>
                                <option>$50K - $60K</option>
                                <option>$60K - $70K</option>
                                <option>$70K - $80K</option>
                                <option>$80K - $90K</option>
                                <option>$90K - $100K</option>
                                <option>$100K - $125K</option>
                                <option>$125K - $150K</option>
                                <option>$150K - $175K</option>
                                <option>$175K - $200K</option>
                                <option>Over $200K</option>
                            </select>
                        </div>

                        {/* Location */}
                        <div className="mb-6">
                            <label className="block font-semibold mb-2">
                                Location
                            </label>
                            <input
                                type="text"
                                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                placeholder="Company Location"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                required
                            />
                        </div>

                        {/* Company Info */}
                        <h3 className="text-2xl font-bold mb-4">Company Info</h3>

                        <div className="mb-5">
                            <input
                                type="text"
                                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                placeholder="Company Name"
                                value={companyName}
                                onChange={(e) => setCompanyName(e.target.value)}
                            />
                        </div>

                        <div className="mb-5">
                            <textarea
                                rows="4"
                                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                placeholder="Company Description"
                                value={companyDescription}
                                onChange={(e) => setCompanyDescription(e.target.value)}
                            />
                        </div>

                        <div className="mb-5">
                            <input
                                type="email"
                                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                placeholder="Contact Email"
                                value={contactEmail}
                                onChange={(e) => setContactEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mb-8">
                            <input
                                type="tel"
                                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                placeholder="Contact Phone"
                                value={contactPhone}
                                onChange={(e) => setContactPhone(e.target.value)}
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-indigo-600 hover:bg-indigo-700 transition text-white font-bold py-3 rounded-full"
                        >
                            Add Job
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default AddJobPage;