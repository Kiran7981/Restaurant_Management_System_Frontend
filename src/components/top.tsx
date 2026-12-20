import { Link } from 'react-router-dom';

import account from '../data/account.json';

import rmslogo from '../assets/rmslogo.png';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

interface TopProps {
    className?: string;
}

const Top = ({ className = "" }: TopProps) => {
    return (
        <div className={`flex items-center justify-between bg-[#B89A78] p-4 ${className}`}>
            <div className="flex items-center gap-3 border-r border-white pr-4">
                <img
                    src={rmslogo}
                    alt="RMS Logo"
                    className="h-10 w-10 object-contain"
                />

                <h2 className="text-white text-[12px] font-semibold">
                    RESTAURANT
                </h2>
            </div>
            <div className="flex-1 items-center gap-2 ml-4">
                <h1 className="text-white text-[20px] font-bold">
                    Restaurant
                </h1>
                <h1 className="text-white text-[20px] font-bold">
                    Management System
                </h1>
            </div>

             <Link
                to="/waiter/settings/account-overview"
                className="flex items-center gap-2 p-2 rounded-lg hover:bg-[#A48767] transition-colors"
            >
                <div className="hidden sm:block text-right">
                    <p className="text-white text-[14px] font-semibold">
                        {account.name}
                    </p>
                    <p className="text-white text-[12px]">
                        {account.role}
                    </p>
                </div>

                {account.profileImage ? (
                    <img
                        src={account.profileImage}
                        alt="Profile"
                        className="h-9 w-9 rounded-full object-cover"
                    />
                ) : (
                    <AccountCircleIcon className="text-white" fontSize="large" />
                )}
            </Link>
        </div>
    );
}

export default Top;
