import tableImage from '../assets/table.jpg';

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
        <button
            className={`
                relative overflow-hidden
                w-full max-w-[300px] min-w-[100px]
                min-h-[40px] h-[150px] max-h-[200px]
                rounded-[12px]
                flex flex-col items-center justify-center
                gap-2 p-4
                shadow-md
                transition-all duration-300
                hover:shadow-lg hover:shadow-black/30
                hover:scale-[1.02]
            `}
            style={{
                backgroundImage: `url(${tableImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            }}
        >
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/50" />

            {/* Table information */}
            <div className="relative z-10 flex flex-col items-center justify-center gap-2">

                <h2 className="text-[18px] font-bold text-white">
                    {tableNumber}
                </h2>

                <p className="text-[13px] text-white">
                    {seats} Seats
                </p>

                <span className={`
                    px-4 py-1 rounded-full text-[12px] font-semibold
                    ${
                        isAvailable
                            ? "bg-green-200 text-green-900"
                            : "bg-red-200 text-red-900"
                    }
                `}>
                    {status}
                </span>

            </div>
        </button>
    );
};

export default TableComponent;