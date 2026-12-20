import ScheduleIcon from '@mui/icons-material/Schedule';
import orderData from '../data/order.json';

const Preparing = () => {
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
                {orderData.preparingOrders}
            </span>

            {/* Icon and label */}
            <div className="flex flex-row items-center justify-center gap-2">
                <ScheduleIcon sx={{ fontSize: 24 }} />
                <span className="text-[14px]">
                    Preparing
                </span>
            </div>

        </div>
    );
};

export default Preparing;