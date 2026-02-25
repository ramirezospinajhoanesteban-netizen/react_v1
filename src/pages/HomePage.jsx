import Hero from '../componenst/Hero';
import HomeCards from '../componenst/HomeCards';
import JobListinings from '../componenst/JobListinings';
import ViewAlljobs from '../componenst/ViewAllJobs';

const HomePage = () => {
  return (
     <>
     <HomeCards/>
      <Hero/>
     <JobListinings isHome={true} />
     <ViewAlljobs/>
     </>
  )
}

export default HomePage