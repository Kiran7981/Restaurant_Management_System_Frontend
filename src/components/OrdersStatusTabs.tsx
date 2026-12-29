
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

import OrderTableComponent from './OrderTableComponent';
import orderData from '../data/order.json';

export type OrderStatus =
    | 'Paid'
    | 'Preparing'
    | 'Served'
    | 'Complete';

export interface Order {
    id: number;
    orderNumber: string;
    tableNumber: string;
    customerName: string;
    items: number;
    total: number;
    status: OrderStatus;
    waiterId: number;
    waiterName: string;
    createdAt: string;
    paidInAdvance: boolean;
}

interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
}

function CustomTabPanel({
    children,
    value,
    index,
    ...other
}: TabPanelProps) {
    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`order-tabpanel-${index}`}
            aria-labelledby={`order-tab-${index}`}
            {...other}
        >
            {value === index && (
                <Box sx={{ p: 3 }}>
                    {children}
                </Box>
            )}
        </div>
    );
}

function a11yProps(index: number) {
    return {
        id: `order-tab-${index}`,
        'aria-controls': `order-tabpanel-${index}`,
    };
}

const OrderStatusTabs = () => {
    const [value, setValue] = React.useState(0);

    const [orders, setOrders] = React.useState<Order[]>(
        orderData as Order[]
    );

    const handleChange = (
        _event: React.SyntheticEvent,
        newValue: number
    ) => {
        setValue(newValue);
    };

    // Change order to the next status
    const handleDone = (orderId: number) => {
        setOrders((previousOrders) =>
            previousOrders.map((order) => {
                if (order.id !== orderId) {
                    return order;
                }

                let nextStatus: OrderStatus;

                if (order.paidInAdvance) {
                    // Workflow 1: Paid -> Preparing -> Served -> Complete
                    switch (order.status) {
                        case 'Paid':
                            nextStatus = 'Preparing';
                            break;

                        case 'Preparing':
                            nextStatus = 'Served';
                            break;

                        case 'Served':
                            nextStatus = 'Complete';
                            break;

                        case 'Complete':
                            nextStatus = 'Complete';
                            break;

                        default:
                            nextStatus = order.status;
                    }
                } else {
                    // Workflow 2: Preparing -> Served -> Paid -> Complete
                    switch (order.status) {
                        case 'Preparing':
                            nextStatus = 'Served';
                            break;

                        case 'Served':
                            nextStatus = 'Paid';
                            break;

                        case 'Paid':
                            nextStatus = 'Complete';
                            break;

                        case 'Complete':
                            nextStatus = 'Complete';
                            break;

                        default:
                            nextStatus = order.status;
                    }
                }

                return {
                    ...order,
                    status: nextStatus,
                };
            })
        );
    };

    // All orders remain in the list, including completed orders.
    const tabs = [
        { label: 'All Orders', status: 'All' },
        { label: 'Paid', status: 'Paid' },
        { label: 'Preparing', status: 'Preparing' },
        { label: 'Served', status: 'Served' },
        { label: 'Complete', status: 'Complete' },
    ] as const;

    return (
        <Box sx={{ width: '100%' }}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tabs
                    value={value}
                    onChange={handleChange}
                    variant="scrollable"
                    scrollButtons="auto"
                    aria-label="Order status tabs"
                    sx={{
                        '& .MuiTab-root': {
                            textTransform: 'none',
                            fontSize: '14px',
                            color: '#806351',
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
                    {tabs.map((tab, index) => (
                        <Tab
                            key={tab.label}
                            label={tab.label}
                            {...a11yProps(index)}
                        />
                    ))}
                </Tabs>
            </Box>

            {tabs.map((tab, index) => (
                <CustomTabPanel
                    key={tab.label}
                    value={value}
                    index={index}
                >
                    <OrderTableComponent
                        orders={
                            tab.status === 'All'
                                ? orders
                                : orders.filter(
                                    (order) =>
                                        order.status === tab.status
                                )
                        }
                        onDone={
                            tab.status === 'Complete'
                                ? undefined
                                : handleDone
                        }
                    />
                </CustomTabPanel>
            ))}
        </Box>
    );
};

export default OrderStatusTabs;
