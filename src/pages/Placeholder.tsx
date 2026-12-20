
import { useLocation } from "react-router-dom";

const Placeholder = () => {
    const location = useLocation();

    const pageName = location.pathname.split("/").pop();

    return (
        <div className="flex-1 flex items-center justify-center">
            <h1 className="text-3xl font-bold text-gray-700 capitalize">
                {pageName === "waiter" ? "Overview" : pageName}
                {" "}Page Coming Soon
            </h1>
        </div>
    );
};

export default Placeholder;
