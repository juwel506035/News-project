import Link from 'next/link';

const NotFound = () => {
    return (
        <div className='h-[70vh] flex justify-center items-center flex-col'>
            <h2 className='text-5xl font-bold text-purple-400'>This page could not be found.</h2>

            <Link href="/" className="btn btn-primary mt-5">
                Back to Home
            </Link>
        </div>
    );
};

export default NotFound;