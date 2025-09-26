import { useNavigate } from 'react-router-dom';
import Empty from '../assets/images/Notfound.png'

function ErrorPage() {

    const navigate = useNavigate();

    return (
        <>
            <div className="h-screen w-full flex justify-center items-center  ">
                <div className="flex flex-col justify-center items-center">
                    <div className="w-[400px] h-[400px] overflow-hidden">
                        <img
                            src={Empty}
                            alt="empty"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <p className="italic text-gray-700">Oops, page not found...</p>
                    <div className="mt-3">
                        <button
                            className='w-[150px] h-[45px] bg-blue-800 text-[14px] text-white rounded-md cursor-pointer'
                            onClick={() => navigate('/')}
                        >Back home </button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ErrorPage;