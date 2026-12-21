
import OrderIcon from '@mui/icons-material/RestaurantMenu';

import orderData from '../../data/order.json';
import accountData from '../../data/account.json';

interface Order {
    id: number;
    orderNumber: string;
    tableNumber: string;
    customerName: string;
    items: number;
    total: number;
    status: string;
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

const TodayOrderW = () => {

    // Waiter sees only their own orders.
    // Manager and Admin see all orders.
    const visibleOrders = user.role === "Waiter"
        ? orders.filter((order) => order.waiterId === user.id)
        : orders;

    return (
        <div className="
            h-[100px] w-full sm:w-[264px]
            bg-white text-[#68432F]
            px-4 py-2 rounded-[8px]
            flex flex-col items-center justify-center gap-2
            shadow-md shadow-black/25
            hover:bg-[#A48767]
            transition-colors
        ">
            <span className="text-[24px] font-bold">
                {visibleOrders.length}
            </span>

            <div className="flex items-center justify-center gap-2">
                <OrderIcon sx={{ fontSize: 24 }} />
                <span className="text-[14px]">
                    Total Orders
                </span>
            </div>
        </div>
    );
};

export default TodayOrderW;
