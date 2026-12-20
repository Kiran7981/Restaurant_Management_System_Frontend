import DoneAllIcon from '@mui/icons-material/DoneAll';
import orderData from '../data/order.json';

const Served = () => {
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

            {/* Order count */}
            <span className="text-[24px] font-bold">
                {orderData.servedOrders}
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