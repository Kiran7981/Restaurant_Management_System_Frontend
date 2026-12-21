
import DoneAllIcon from '@mui/icons-material/DoneAll';

import orderData from '../data/order.json';
import accountData from '../data/account.json';

type OrderStatus = "Served" | "Preparing" | "Complete";

interface Order {
    id: number;
    orderNumber: string;
    tableNumber: string;
    customerName: string;
    items: number;
    total: number;
    status: OrderStatus;
    waiterId: number;
    waiterName: string;
    createdAt: string;
}

interface Account {
    id: number;
    name: string;
    username: string;
    email: string;
    phone: string;
    role: "Waiter" | "Manager" | "Admin";
    department: string;
    status: string;
    profileImage: string;
    joinedDate: string;
}

const orders = orderData as Order[];
const user = accountData as Account;

const Served = () => {

    // Filter orders according to user role
    const visibleOrders = user.role === "Waiter"
        ? orders.filter((order) => order.waiterId === user.id)
        : orders;

    // Count Served orders
    const servedCount = visibleOrders.filter(
        (order) => order.status === "Served"
    ).length;

    return (
        <div className="
            h-[100px]
            w-full sm:w-[264px]
            bg-white
            text-[#68432F]
            px-4 py-2
            rounded-[8px]
            flex flex-col
            items-center justify-center
            gap-2
            shadow-md shadow-black/25
            hover:bg-[#A48767]
            transition-colors
        ">

            {/* Order count */}
            <span className="text-[24px] font-bold">
                {servedCount}
            </span>

            {/* Icon and label */}
            <div className="flex flex-row items-center justify-center gap-2">
                <DoneAllIcon sx={{ fontSize: 24 }} />
                <span className="text-[14px]">
                    Served
                </span>
            </div>

        </div>
    );
};

export default Served;
