import { useState } from 'react';
import ViewAllButton from './../ViewAllButton';
import TableRestaurantIcon from '@mui/icons-material/TableRestaurant';
import OrderTableComponent from '../OrderTableComponent';
import orderData from '../../data/order.json';
import type { Order, OrderStatus } from '../OrdersStatusTabs';

const RecentOrder = () => {
    const [orders, setOrders] = useState<Order[]>(orderData as Order[]);

    const handleDone = (orderId: number) => {
        setOrders((currentOrders) =>
            currentOrders.map((order) => {
                if (order.id !== orderId) {
                    return order;
                }

                let nextStatus: OrderStatus;
                switch (order.status) {
                    case 'Preparing':
                        nextStatus = 'Served';
                        break;
                    case 'Served':
                        nextStatus = 'Complete';
                        break;
                    case 'Complete':
                        nextStatus = 'Paid';
                        break;
                    default:
                        nextStatus = 'Preparing';
                }

                return { ...order, status: nextStatus };
            })
        );
    };

    return (
        <div className="
            w-full h-[336px]
            flex flex-col gap-4
            bg-white rounded-[8px]
            shadow-md shadow-black/25
            overflow-hidden
        ">

            {/* Header */}
            <div className="
                flex justify-between items-center
                w-full shrink-0
                bg-[#B89A78]
                p-2 sm:p-4
            ">
                <div className="flex items-center gap-2">
                    <TableRestaurantIcon
                        sx={{ fontSize: 24, color: 'white' }}
                    />

                    <span className="text-[16px] font-bold text-white">
                        Recent Orders
                    </span>
                </div>

                <ViewAllButton />
            </div>

            {/* Full-width order table */}
            <div className="
                flex-1 min-h-0 min-w-0
                w-full
            ">
                <OrderTableComponent
                    orders={orders.slice(0, 5)}
                    onDone={handleDone}
                />
            </div>

        </div>
    );
};

export default RecentOrder;
