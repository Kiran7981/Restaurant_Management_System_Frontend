import PaymentsIcon from '@mui/icons-material/Payments';
import orderData from '../data/order.json';

interface Order {
    id: number;
    orderNumber: string;
    tableNumber: string;
    customerName: string;
    items: number;
    total: number;
    status: 'Paid' | 'Preparing' | 'Served' | 'Complete';
    waiterId: number;
    waiterName: string;
    createdAt: string;
    paidInAdvance: boolean;
}

const PaidToday = () => {

    // Get today's date in YYYY-MM-DD format
    const today = new Date().toLocaleDateString('en-CA');

    // Calculate today's total bill payment
    const totalBillPayment = (orderData as Order[])
        .filter((order) => {
            const orderDate = order.createdAt.slice(0, 10);

            const isPaid =
                order.paidInAdvance ||
                order.status === 'Paid' ||
                order.status === 'Complete';

            return orderDate === today && isPaid;
        })
        .reduce((total, order) => total + order.total, 0);

    return (
        <div className="
            h-[100px]
            w-full
            sm:w-[264px]
            bg-white
            text-[#68432F]
            px-4 py-2
            rounded-[8px]
            flex flex-col
            items-center
            justify-center
            gap-2
            shadow-md shadow-black/25
            hover:bg-[#A48767]
            transition-colors
        ">

            {/* Total bill payment */}
            <span className="text-[24px] font-bold">
                {totalBillPayment.toLocaleString()} MMK
            </span>

            {/* Icon and label */}
            <div className="flex flex-row items-center justify-center gap-2">
                <PaymentsIcon sx={{ fontSize: 24 }} />

                <span className="text-[14px]">
                    Total Bill Payment Today
                </span>
            </div>

        </div>
    );
};

export default PaidToday;
