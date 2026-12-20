import SignalCellularAltIcon from '@mui/icons-material/SignalCellularAlt';

const OverviewComponent = () => {
    return (
            <div className="h-[100px] w-[260px] justify-center text-black px-4 py-2 flex items-center gap-2 ">
                <SignalCellularAltIcon
                    sx={{ fontSize: 40 }}
                    className="text-[#806351] mt-2"
                />
                <div className="flex flex-col">
                    <span className="text-[24px] font-bold">
                        Overview
                    </span>
                    <span className="text-[12px] text-gray-600">
                        Welcome to the Overview page!
                    </span>
                </div>
            </div>
    );
}
 export default OverviewComponent;