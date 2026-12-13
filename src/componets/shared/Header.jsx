import Image from 'next/image';
import { connection } from 'next/server';
import logo from '@/assets/logo.png';
import { format } from 'date-fns';

const Header = async () => {
    await connection();
    const date = format(new Date(), 'EEEE, MMMM dd, yyyy');

    return (
        <div className='text-center py-7 space-y-4'>
            <Image className='mx-auto' src={logo} width={200} height={200} alt="Logo" /><p>Journalism Without Fear or Favor</p>
            <p>{date}</p>
            <h1>Header</h1>
        </div>
    );
};

export default Header;