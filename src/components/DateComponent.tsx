import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';

const DateComponent = () => {
    const today = new Date();

    const formattedDate = today.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });

    return (
            <button className="h-[40px] w-[148px] justify-center bg-[#806351] text-white text-[14px] px-4 py-2 rounded-[8px] hover:bg-[#A48767] transition-colors flex items-center gap-2 shadow-md shadow-black/25">
                <CalendarMonthIcon className="text-whitex" />
                {formattedDate}
            </button>
    );
}   

export default DateComponent;