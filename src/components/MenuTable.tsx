
import { useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import { Tabs, Tab, Box, Typography } from '@mui/material';

import menuData from '../data/menu.json';
import AddToOrderButton from './WaiterComponent/AddToOrderButton';

interface MenuItem {
    id: number;
    name: string;
    category: string;
    price: number;
    description: string;
    status: 'Available' | 'Unavailable';
    image: string;
}

const menus = menuData as MenuItem[];

const menuImages = import.meta.glob(
    '../assets/menu/*',
    {
        eager: true,
        query: '?url',
        import: 'default',
    }
) as Record<string, string>;

const categories = [
    'All Items',
    'Main Course',
    'Appetizers',
    'Drinks',
    'Desserts',
    'Snacks',
    'Special Menu',
];

interface MenuComponentProps {
    orderItems: Record<number, number>;
    setOrderItems: Dispatch<SetStateAction<Record<number, number>>>;
}

const MenuTableComponent = ({
    orderItems,
    setOrderItems,
}: MenuComponentProps) => {
    const [value, setValue] = useState(0);

    const handleChange = (
        _event: React.SyntheticEvent,
        newValue: number
    ) => {
        setValue(newValue);
    };

    const filteredMenus = menus.filter(
        (menu) =>
            menu.status === 'Available' &&
            (value === 0 || menu.category === categories[value])
    );

    return (
        <Box sx={{ width: '100%', minWidth: 0 }}>

            {/* Menu Categories */}
            <Tabs
                value={value}
                    onChange={handleChange}
                    variant="scrollable"
                    scrollButtons="auto"
                    aria-label="Order status tabs"
                    sx={{
                        '& .MuiTab-root': {
                            fontSize: '13px',
                            textTransform: 'none',
                            color: '#806351',
                            minWidth: '100px',
                        },
                        '& .Mui-selected': {
                            color: '#68432F',
                            fontWeight: 'bold',
                        },
                        '& .MuiTabs-indicator': {
                            backgroundColor: '#806351',
                        },
                    }}
            >
                {categories.map((category) => (
                    <Tab key={category} label={category} />
                ))}
            </Tabs>

            {/* Menu Items */}
            <Box sx={{ mt: 2 }}>
                {filteredMenus.map((menu) => {
                    const imagePath =
                        menuImages[
                            `../assets/menu/${menu.image.split('/').pop()}`
                        ];

                    return (
                        <Box
                            key={menu.id}
                            sx={{
                                display: 'grid',
                                gridTemplateColumns: {
                                    xs: '80px minmax(0, 1fr)',
                                    sm: '100px minmax(0, 1fr) auto',
                                },
                                alignItems: 'center',
                                gap: 2,
                                padding: '12px 16px',
                                borderBottom: '1px solid #EAE2DC',
                            }}
                        >
                            {/* Food Image */}
                            <Box
                                component="img"
                                src={imagePath}
                                alt={menu.name}
                                sx={{
                                    width: '100%',
                                    height: '85px',
                                    objectFit: 'cover',
                                    borderRadius: '8px',
                                }}
                            />

                            {/* Menu Information */}
                            <Box sx={{ minWidth: 0 }}>
                                <Typography
                                    component="p"
                                    sx={{
                                        fontSize: '12px',
                                        fontWeight: 'bold',
                                        color: '#68432F',
                                    }}
                                >
                                    {menu.name}
                                </Typography>

                                <Typography
                                    sx={{
                                        fontSize: '12px',
                                        color: '#888',
                                    }}
                                >
                                    {menu.description}
                                </Typography>

                                <Typography
                                    sx={{
                                        fontSize: '12px',
                                        fontWeight: 'bold',
                                        color: '#806351',
                                        whiteSpace: 'nowrap',
                                    }}
                                >
                                    {menu.price.toLocaleString()} MMK
                                </Typography>
                            </Box>

                            {/* Add To Order */}
                            <AddToOrderButton
                                menu={menu}
                                orderItems={orderItems}
                                setOrderItems={setOrderItems}
                            />
                        </Box>
                    );
                })}

                {filteredMenus.length === 0 && (
                    <Typography
                        sx={{
                            textAlign: 'center',
                            padding: 3,
                            fontSize: '13px',
                            color: '#888',
                        }}
                    >
                        No menu items available.
                    </Typography>
                )}
            </Box>
        </Box>
    );
};

export default MenuTableComponent;
