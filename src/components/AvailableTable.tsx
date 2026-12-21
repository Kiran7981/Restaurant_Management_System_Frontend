import TableRestaurantIcon from '@mui/icons-material/TableRestaurant';
import tableData from '../data/table.json';

const AvailableTable = () => {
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
                {tableData.filter(table => table.status === "Available").length}
            </span>

            {/* Icon and label */}
            <div className="flex flex-row items-center justify-center gap-2">
                <TableRestaurantIcon sx={{ fontSize: 24 }} />
                <span className="text-[14px]">
                    Available Tables
                </span>
            </div>

        </div>
    );
};

export default AvailableTable;