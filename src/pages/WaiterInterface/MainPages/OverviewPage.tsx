import AddOrderComponent from "../../../components/WaiterComponent/AddOrderComponent";

const OverviewPage = () => {
    return (
        <div className="w-full min-w-0 p-3 sm:p-4 md:p-6">

            <h1 className="text-xl sm:text-2xl font-bold mb-4">
                Overview
            </h1>

            <p className="text-gray-600 mb-6">
                Welcome to the Overview page!
            </p>

            <AddOrderComponent />

        </div>
    );
};

export default OverviewPage;
