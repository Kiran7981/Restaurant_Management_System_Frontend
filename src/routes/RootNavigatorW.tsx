
import { NavLink, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import OverviewPage from "../pages/WaiterInterface/MainPages/OverviewPage";
import OrdersPage from "../pages/WaiterInterface/MainPages/OrdersPage";
import MenuPage from "../pages/WaiterInterface/MainPages/MenuPage";
import TablePage from "../pages/WaiterInterface/MainPages/TablePage";
import Placeholder from "../pages/Placeholder";

import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import MenuBookIcon from '@mui/icons-material/MenuBook';
import OrderIcon from '@mui/icons-material/RestaurantMenu';
import TableRestaurantIcon from "@mui/icons-material/TableRestaurant";
import BillIcon from "@mui/icons-material/ReceiptLong";
import SettingsIcon from "@mui/icons-material/Settings";
import BillPaymentPage from "../pages/WaiterInterface/MainPages/BillPaymentPage";

import account from '../data/account.json';

interface RootNavigatorProps {
    className?: string;
}

const RootNavigatorW = ({ className = "" }:RootNavigatorProps ) => {
    const [isOpen, setIsOpen] = useState(true);

    const navClass = ({ isActive }: { isActive: boolean }) =>
        `h-[50px] w-full text-[15px] flex items-center gap-3 p-3 rounded-[16px] transition-all duration-300
        ${
            isActive
                ? "bg-white text-[#68432F] shadow-md shadow-black/20"
                : "text-white hover:bg-[#A48767]"
        }
        ${!isOpen ? "justify-center" : "justify-center md:justify-start"}`;

    return (
        <div className={`flex flex-1 min-w-0 items-stretch gap-2 sm:gap-3 md:gap-4 ${className}`}>

            {/* Sidebar */}
            <aside
                className={`                    
                    ${isOpen ? "w-[70px] md:w-[204px]" : "w-[70px]"}
                    h-[calc(100dvh-120px)]
                    sticky top-[120px] sm:top-[88px] md:top-[100px] self-start
                    min-h-[300px]
                    max-h-[720px]
                    shrink-0
                    bg-[#B89A78]
                    text-white
                    flex flex-col
                    p-2 md:p-3
                    rounded-[8px]
                    transition-all duration-300
                    overflow-y-auto
                `}
            >

                {/* Sidebar Header */}
                <div className={`hidden md:flex items-center mb-4 ${
                    isOpen ? "justify-center" : "justify-between"
                }`}>

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="h-[40px] w-[40px] flex items-center justify-center rounded-[8px] hover:bg-[#A48767] transition-colors"
                    >
                        <MenuIcon />
                    </button>

                    {isOpen && (
                        <h2 className="text-[20px] font-bold">
                            {account.role}
                        </h2>
                    )}
                </div>

                <div className="hidden md:block border-t border-white mb-3" />

                {/* Navigation Links */}
                <nav className="flex flex-col flex-1 items-center md:items-stretch gap-3">

                    <NavLink to="/waiter" end className={navClass}>
                        <HomeIcon />
                        {isOpen && <span className="hidden md:inline">Overview</span>}
                    </NavLink>

                    <NavLink to="/waiter/orders" className={navClass}>
                        <OrderIcon />
                        {isOpen && <span className="hidden md:inline">Orders</span>}
                    </NavLink>

                    <NavLink to="/waiter/menu" className={navClass}>
                        <MenuBookIcon />
                        {isOpen && <span className="hidden md:inline">Menu</span>}
                    </NavLink>

                    <NavLink to="/waiter/tables" className={navClass}>
                        <TableRestaurantIcon />
                        {isOpen && <span className="hidden md:inline">Tables</span>}
                    </NavLink>

                    <NavLink to="/waiter/bill-payment" className={navClass}>
                        <BillIcon />
                        {isOpen && <span className="hidden md:inline">Bill & Payment</span>}
                    </NavLink>

                    <div className="border-t border-white w-full my-1" />

                    <NavLink to="/waiter/settings" className={navClass}>
                        <SettingsIcon />
                        {isOpen && <span className="hidden md:inline">Settings</span>}
                    </NavLink>

                </nav>
            </aside>

            {/* Page Content and Routes */}
            <main className="flex-1 min-w-0 relative z-10">
                <Routes>
                    <Route path="/waiter" element={<OverviewPage />} />
                    <Route path="/waiter/orders" element={<OrdersPage />} />
                    <Route path="/waiter/menu" element={<MenuPage />} />
                    <Route path="/waiter/tables" element={<TablePage />} />
                    <Route path="/waiter/bill-payment" element={<BillPaymentPage />} />
                    <Route path="/waiter/settings" element={<Placeholder />} />

                    <Route
                        path="/waiter/settings/account-overview"
                        element={<Placeholder />}
                    />

                    <Route
                        path="*"
                        element={<Navigate to="/waiter" replace />}
                    />
                </Routes>
            </main>

        </div>
    );
};

export default RootNavigatorW;
