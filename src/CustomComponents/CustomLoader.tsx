import React from 'react';
import { FaSpinner } from 'react-icons/fa';

const CustomLoader: React.FC = () => {
    return (
        <div className="flex justify-center items-center h-screen">
            <FaSpinner className="text-blue-800 text-4xl animate-spin" />
        </div>
    );
};

export default CustomLoader;
