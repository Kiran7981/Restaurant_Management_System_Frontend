
import type { Dispatch, SetStateAction } from 'react';
import { Button } from '@mui/material';

interface MenuItem {
    id: number;
    name: string;
    category: string;
    price: number;
    description: string;
    status: 'Available' | 'Unavailable';
    image: string;
}

interface AddToOrderButtonProps {
    menu: MenuItem;
    orderItems: Record<number, number>;
    setOrderItems: Dispatch<SetStateAction<Record<number, number>>>;
}

const AddToOrderButton = ({
    menu,
    setOrderItems,
}: AddToOrderButtonProps) => {

    const handleAddToOrder = () => {
        setOrderItems((previousItems) => ({
            ...previousItems,
            [menu.id]: (previousItems[menu.id] || 0) + 1,
        }));
    };

    return (
        <Button
            variant="contained"
            onClick={handleAddToOrder}
            sx={{
                bgcolor: '#806351',
                color: '#FFFFFF',
                textTransform: 'none',
                fontSize: '12px',
                borderRadius: '6px',
                whiteSpace: 'nowrap',
                '&:hover': {
                    bgcolor: '#A48767',
                },
            }}
        >
            Add to Order
        </Button>
    );
};

export default AddToOrderButton;
