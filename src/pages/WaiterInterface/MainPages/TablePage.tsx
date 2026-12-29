import AddOrderComponent from "../../../components/WaiterComponent/AddOrderComponent";
import DateComponent from "../../../components/DateComponent";
import Table from "../../../components/Table";
import TableComponent from "../../../components/TableComponent";
import tableData from '../../../data/table.json';

export type TableStatus = "Available" | "Busy";

interface RestaurantTable {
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
const tables: RestaurantTable[] = tableData
    .filter((table) => isTableStatus(table.status))
    .map((table) => ({
        id: table.id,
        tableNumber: table.tableNumber,
        seats: table.seats,
        status: table.status as TableStatus,
    }));

const TablePage = () => {
    return (
        <div className="
            w-full min-w-0 p-2 sm:p-4 md:p-6
            overflow-y-auto flex flex-col gap-4
        ">

            {/* Header */}
            <div className="
                flex flex-col
                gap-3
                mb-4
                sm:flex-row
                sm:justify-between
                sm:items-center
            ">

                <div className="w-full sm:w-auto">
                    <Table />
                </div>

                <div className="
                    flex flex-row
                    items-center
                    gap-2 sm:gap-3 md:gap-4
                    w-full sm:w-auto
                ">
                    <div className="flex-1 sm:flex-none">
                        <DateComponent />
                    </div>

                    <div className="flex-1 sm:flex-none">
                        <AddOrderComponent />
                    </div>
                </div>

            </div>

            {/* Table Cards */}
            <div className="
                flex-1 min-h-0
                overflow-y-auto
                p-4
            ">
                <div className="
                    grid
                    grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4
                    gap-3 sm:gap-4
                    w-full
                    h-full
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

export default TablePage;