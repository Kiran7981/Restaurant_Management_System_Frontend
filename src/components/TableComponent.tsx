export type TableStatus = "Available" | "Busy";

interface TableComponentProps {
    tableNumber: string;
    seats: number;
    status: TableStatus;
}

const TableComponent = ({
    tableNumber,
    seats,
    status
}: TableComponentProps) => {

    const isAvailable = status === "Available";

    return (
        <button className={`
            w-full max-w-[200px] min-h-[40px] max-h-[96px] min-w-[100px]
            rounded-[12px] border-2
            flex flex-col items-center justify-center
            gap-2 p-4 shadow-md
            ${
                isAvailable
                    ? "border-green-500 bg-green-50"
                    : "border-red-500 bg-red-50"
            }
            hover:bg-white hover:shadow-lg hover:shadow-black/25
            transition-colors
        `}>
            <h2 className="text-[16px] font-bold text-[#806351]">
                {tableNumber}
            </h2>

            <p className="text-[12px] text-gray-600">
                {seats} Seats
            </p>

            <span className={`
                px-4 py-1 rounded-full text-[13px] font-semibold
                ${
                    isAvailable
                        ? "bg-green-200 text-green-800"
                        : "bg-red-200 text-red-800"
                }
            `}>
                {status}
            </span>
        </button>
    );
};

export default TableComponent;