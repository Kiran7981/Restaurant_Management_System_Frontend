import { useState } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    IconButton,
    Typography,
    Box,
} from '@mui/material';

import CloseIcon from '@mui/icons-material/Close';

import ChooseTable from './ChooseTable';
import GuestNameComponent from './GuestNameComponent';
import MenuComponent from './MenuComponent';
import ItemAndQuantity from './ItemAndQuantity';
import GuestRequestComponent from './GuestRequestComponent';
import CancelButton from './CancelButton';
import CreateOrderButton from './CreateOrderButton';

import menuData from '../../data/menu.json';
import Subtotal from './Subtotal';

interface MenuItem {
    id: number;
    name: string;
    category: string;
    price: number;
    description: string;
    status: 'Available' | 'Unavailable';
}

const menus = menuData as MenuItem[];

interface AddOrderSectionProps {
    open: boolean;
    onClose: () => void;
}

const AddOrderSection = ({ open,onClose }: AddOrderSectionProps) => {
    const [selectedTable, setSelectedTable] = useState('');
    const [guestName, setGuestName] = useState('');
    const [guestRequest, setGuestRequest] = useState('');
    const [orderItems, setOrderItems] = useState<Record<number, number>>({});

    const handleClose = () => {
        setSelectedTable('');
        setGuestName('');
        setGuestRequest('');
        setOrderItems({});
        onClose();
    };

    const handleCancel = () => {
        setSelectedTable('');
        setGuestName('');
        setGuestRequest('');
        setOrderItems({});
    };

    const handleCreateOrder = () => {
        const selectedItems = menus
            .filter((menu) => (orderItems[menu.id] || 0) > 0)
            .map((menu) => ({
                menuId: menu.id,
                menuName: menu.name,
                price: menu.price,
                quantity: orderItems[menu.id],
                subtotal: menu.price * orderItems[menu.id],
            }));

        if (selectedItems.length === 0) {
            return;
        }

        const total = selectedItems.reduce(
            (sum, item) => sum + item.subtotal,
            0
        );

        const newOrder = {
            id: Date.now(),
            tableId: selectedTable,
            guestName: guestName,
            items: selectedItems,
            total: total,
            status: 'Preparing',
            createdAt: new Date().toISOString(),
        };

        console.log('New Order:', newOrder);

        // Reset the order form
        setSelectedTable('');
        setGuestName('');
        setOrderItems({});

        // Close Add Order section
        onClose();
    };

    const hasSelectedOrder = Object.values(orderItems).some(
        (quantity) => quantity > 0
    );

    const subtotal = menus.reduce((total, menu) => {
        const quantity = orderItems[menu.id] || 0;
        return total + menu.price * quantity;
    }, 0);

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            fullWidth
            maxWidth={false}
            slotProps={{
                paper: {
                    sx: {
                        width: '672px',
                        maxWidth: '95vw',
                        borderRadius: '12px',
                    },
                },
            }}
        >
            <DialogTitle className="flex items-center justify-between">
                <Typography
                    component="h2"
                    sx={{ fontWeight: 'bold', fontSize: '20px' }}
                >
                    Add New Order
                </Typography>

                <IconButton onClick={handleClose}>
                    <CloseIcon />
                </IconButton>
            </DialogTitle>

            <DialogContent dividers>
                <Box className="flex flex-col gap-4 w-full">

                    {/* Guest Information */}
                    <Box className="
                        grid grid-cols-1
                        sm:grid-cols-2
                        gap-3
                    ">
                        <ChooseTable 
                            selectedTable={selectedTable}
                            setSelectedTable={setSelectedTable}
                        />
                        <GuestNameComponent 
                            guestName={guestName}
                            setGuestName={setGuestName}
                        />
                    </Box>

                    <ItemAndQuantity/>

                    {/* Menu Categories and Items */}
                    <MenuComponent 
                        orderItems={orderItems}
                        setOrderItems={setOrderItems}
                    />

                    <Box className="flex flex-col gap-4 w-full">
                        <GuestRequestComponent
                            guestRequest={guestRequest}
                            setGuestRequest={setGuestRequest}
                        />
                    </Box>
                </Box>
            </DialogContent>
            <DialogActions
                sx={{
                    bgcolor: '#FBF8F5',
                    height: '74px',
                    justifyContent: 'space-between',
                    px: 3,
                }}
            >
                <Subtotal subtotal={subtotal} />

                <Box sx={{ display: 'flex', gap: 2 }}>
                    <CancelButton onClick={handleCancel} />

                    <CreateOrderButton
                        onClick={handleCreateOrder}
                        disabled={!hasSelectedOrder}
                    />
                </Box>
            </DialogActions>
        </Dialog>
    );
};

export default AddOrderSection;