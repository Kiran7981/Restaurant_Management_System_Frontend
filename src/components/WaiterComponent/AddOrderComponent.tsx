import AddIcon from '@mui/icons-material/Add';

const AddOrderComponent = () => {
    return (
            <button className="
        h-[40px] w-[148px]
        inline-flex items-center justify-center gap-2
        px-4 py-2
        rounded-[8px]
        bg-[#806351] text-white text-[14px]
        shadow-md shadow-black/25
        hover:bg-[#A48767]
        transition-colors
    ">
        <AddIcon sx={{ fontSize: 18 }} />
        Add Order
    </button>
    );
}   

export default AddOrderComponent;