interface CancelButtonProps {
    onClick: () => void;
}

const CancelButton = ({ onClick }: CancelButtonProps) => {
    return (
        <button
            onClick={onClick}
            className="
                h-[40px] w-[148px]
                inline-flex items-center justify-center gap-2
                px-4 py-2 rounded-[8px]
                bg-white text-black text-[14px]
                shadow-md shadow-black/25
                hover:bg-[#A48767]
                transition-colors
            "
        >
            Cancel
        </button>
    );
};

export default CancelButton;
