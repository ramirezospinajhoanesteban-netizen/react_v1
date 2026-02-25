import {Outlet} from 'react-router-dom';
import Navbar from '../componenst/Navbar';

const MainLayout = () => {
  return (
    <>
    <Navbar/>
    <Outlet/>
    </>
  )
}

export default MainLayout