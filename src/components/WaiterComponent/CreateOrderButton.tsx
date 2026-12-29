import Button from '@mui/material/Button';

interface CreateOrderButtonProps {
    onClick: () => void;
    disabled: boolean;
}

const CreateOrderButton = ({ onClick, disabled }: CreateOrderButtonProps) => {
    return (
        <Button
            variant="contained"
            onClick={onClick}
            disabled={disabled}
            sx={{
                height: '40px',
                width: '148px',
                borderRadius: '8px',
                backgroundColor: '#806351',
                color: 'white',
                fontSize: '14px',
                textTransform: 'none',
                boxShadow: '0 4px 6px rgba(0,0,0,0.2)',
                '&:hover': {
                    backgroundColor: '#A48767',
                },
                '&.Mui-disabled': {
                    backgroundColor: '#D6C8BE',
                    color: '#888',
                },
            }}
        >
            Create Order
        </Button>
    );
};

export default CreateOrderButton;