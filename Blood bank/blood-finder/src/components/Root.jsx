
import { Outlet } from 'react-router-dom';
import LoginPage from './Form/LoginPage';

const Root = () => {
    return (
        <div className='w-full'>
            <Outlet />
        </div>
    );
};

export default Root;