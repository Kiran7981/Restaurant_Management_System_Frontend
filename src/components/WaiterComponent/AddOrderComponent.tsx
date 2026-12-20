import AddIcon from '@mui/icons-material/Add';

const AddOrderComponent = () => {
    return (
            <button className="h-[40px] w-[148px] justify-center bg-[#806351] text-white text-[14px] px-4 py-2 rounded-[8px] hover:bg-[#A48767] transition-colors flex items-center gap-2 shadow-md shadow-black/25">
                <AddIcon className="text-whitex" />
                Add Order
            </button>
    );
}   

export default AddOrderComponent;