import { Suspense } from 'react';
import Header from '@/componets/shared/Header';
import Navbar from '@/componets/shared/Navbar';
import Footer from '@/componets/shared/Footer';
import BreackingNews from '@/componets/shared/BreackingNews';

const MainLayout = ({ children }) => {
    return (
         <>
        <Suspense fallback={null}>
            <Header />
            <BreackingNews />
        </Suspense>
        <Navbar />
        {children}
        <Footer />

         </>
    );
};

export default MainLayout
;