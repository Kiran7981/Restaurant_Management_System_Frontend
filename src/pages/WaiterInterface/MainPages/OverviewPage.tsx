import AddOrderComponent from "../../../components/WaiterComponent/AddOrderComponent";
import DateComponent from "../../../components/DateComponent";
import OverviewComponent from "../../../components/Overview";
import TodayOrderW from "../../../components/WaiterComponent/TodayOrderW";
import Preparing from "../../../components/Preparing";
import Served from "../../../components/Served";
import AvailableTable from "../../../components/AvailableTable";
import TableOverview from "../../../components/TableOverview";
import RecentOrder from "../../../components/WaiterComponent/RecentOrderW";

const OverviewPage = () => {
    return (
        <div className="w-full min-w-0 p-2 sm:p-4 md:p-6 overflow-y-auto flex flex-col gap-4">

            <div className="
                flex flex-col
                gap-3
                mb-4
                sm:flex-row
                sm:justify-between
                sm:items-center
            ">

                <div className="w-full sm:w-auto">
                    <OverviewComponent />
                </div>

                <div className="
                    flex
                    flex-row
                    items-center
                    gap-2
                    sm:gap-3
                    md:gap-4
                    w-full
                    sm:w-auto
                ">
                    <div className="flex-1 sm:flex-none">
                        <DateComponent />
                    </div>

                    <div className="flex-1 sm:flex-none">
                        <AddOrderComponent />
                    </div>
                </div>

            </div>
            <div className="w-full flex flex-col sm:flex-row justify-between gap-8">
                <TodayOrderW />
                <Preparing />
                <Served />
                <AvailableTable />
            </div>
            <div className="w-full mt-4 flex flex-col sm:flex-row justify-between gap-8">
                <TableOverview />
                <RecentOrder />
            </div>
        </div>
    );
};

export default OverviewPage;