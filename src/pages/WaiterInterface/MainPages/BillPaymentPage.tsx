import AddOrderComponent from "../../../components/WaiterComponent/AddOrderComponent";
import DateComponent from "../../../components/DateComponent";
import BillPaymentComponent from "../../../components/BillPayment";
import PaidToday from "../../../components/PaidToday";

export type TableStatus = "Available" | "Busy";

const BillPaymentPage = () => {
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
                    <BillPaymentComponent />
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
            <div className="flex flex-row">
                <PaidToday/>
            </div>
        </div>
    );
};

export default BillPaymentPage;