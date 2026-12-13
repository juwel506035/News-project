import Navbar from '@/componets/shared/Navbar';
import { montserrat } from '@/fonts';

const AuthLayout = ({ children }) => {
    return (
        <div className={montserrat.className}>
        <Navbar />
            {children}
        </div>
    );
};

export default AuthLayout;