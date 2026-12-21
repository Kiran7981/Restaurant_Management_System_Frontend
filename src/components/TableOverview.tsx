import tableData from '../data/table.json';
import TableComponent, { type TableStatus } from './TableComponent';
import ViewAllButton from './ViewAllButton';
import TableRestaurantIcon from '@mui/icons-material/TableRestaurant';

interface Table {
    id: number;
    tableNumber: string;
    seats: number;
    status: TableStatus;
}

// Validate JSON status
const isTableStatus = (status: string): status is TableStatus => {
    return status === "Available" || status === "Busy";
};

// Validate and convert JSON data
const tables: Table[] = tableData
    .filter((table) => isTableStatus(table.status))
    .map((table) => ({
        ...table,
        status: table.status as TableStatus
    }));

const TableOverview = () => {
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
                        Table Overview
                    </span>
                </div>

                <ViewAllButton />
            </div>

            {/* Scrollable table section */}
            <div className="
                flex-1 min-h-0
                overflow-y-auto
                p-4
            ">
                <div className="
                    grid
                    grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3
                    gap-3 sm:gap-4
                    w-full
                ">
                    {tables.map((table) => (
                        <TableComponent
                            key={table.id}
                            tableNumber={table.tableNumber}
                            seats={table.seats}
                            status={table.status}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TableOverview;