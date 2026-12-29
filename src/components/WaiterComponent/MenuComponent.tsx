import { useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import { Tabs, Tab, Box, Typography } from '@mui/material';

import menuData from '../../data/menu.json';
import QuantityComponent from './QuantityComponent';

interface MenuItem {
    id: number;
    name: string;
    category: string;
    price: number;
    description: string;
    status: 'Available' | 'Unavailable';
}

const menus = menuData as MenuItem[];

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

const MenuComponent = ({ orderItems, setOrderItems }: MenuComponentProps) => {
    const [value, setValue] = useState(0);

    const handleChange = (
        _event: React.SyntheticEvent,
        newValue: number
    ) => {
        setValue(newValue);
    };

    const filteredMenus = menus.filter((menu) =>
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
                allowScrollButtonsMobile
                aria-label="Menu categories"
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
                {filteredMenus.map((menu) => (
                    <Box
                        key={menu.id}
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: 'minmax(0, 1fr) 180px',
                            alignItems: 'center',
                            gap: 2,
                            padding: '12px 16px',
                            borderBottom: '1px solid #EAE2DC',
                        }}
                    >
                        {/* Menu Name and Description */}
                        <Box sx={{ 
                            minWidth: 0,
                            alignItems: 'left'
                         }}>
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
                            {/* Menu Price */}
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


                        {/* Quantity */}
                        <QuantityComponent
                        min={0}
                        max={99}
                        value={orderItems[menu.id] ?? 0}
                        onChange={(quantity) => {
                            setOrderItems((current) => ({
                                ...current,
                                [menu.id]: quantity,
                            }));
                        }}
                        size="small"
                        />
                        
                    </Box>
                ))}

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

export default MenuComponent;