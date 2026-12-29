
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import type { ChipProps } from '@mui/material/Chip';

import type { Order, OrderStatus } from './OrdersStatusTabs';

interface OrderTableComponentProps {
    orders: Order[];
    onDone?: (orderId: number) => void;
}

const OrderTableComponent = ({
    orders,
    onDone,
}: OrderTableComponentProps) => {

    const getStatusColor = (
        status: OrderStatus
    ): ChipProps['color'] => {
        switch (status) {
            case 'Paid':
                return 'secondary';

            case 'Preparing':
                return 'warning';

            case 'Served':
                return 'info';

            case 'Complete':
                return 'success';

            default:
                return 'default';
        }
    };

    return (
        <TableContainer
            component={Paper}
            sx={{
                width: '100%',
                height: '100%',
                maxHeight: '100%',
                overflow: 'auto',
                borderRadius: '8px',
            }}
        >
            <Table
                stickyHeader
                sx={{ minWidth: 950 }}
                aria-label="orders table"
            >
                <TableHead>
                    <TableRow>
                        <TableCell>Order ID</TableCell>
                        <TableCell>Table</TableCell>
                        <TableCell>Customer</TableCell>
                        <TableCell align="center">Items</TableCell>
                        <TableCell align="right">Total</TableCell>
                        <TableCell>Status</TableCell>
                        <TableCell>Waiter</TableCell>
                        <TableCell>Date</TableCell>
                        {onDone && (
                            <TableCell align="center">Action</TableCell>
                        )}
                    </TableRow>
                </TableHead>

                <TableBody>
                    {orders.map((order) => (
                        <TableRow key={order.id} hover>
                            <TableCell>
                                {order.orderNumber}
                            </TableCell>

                            <TableCell>
                                {order.tableNumber}
                            </TableCell>

                            <TableCell>
                                {order.customerName}
                            </TableCell>

                            <TableCell align="center">
                                {order.items}
                            </TableCell>

                            <TableCell align="right">
                                {order.total.toLocaleString()} MMK
                            </TableCell>

                            <TableCell>
                                <Chip
                                    label={order.status}
                                    color={getStatusColor(order.status)}
                                    size="small"
                                />
                            </TableCell>

                            <TableCell>
                                {order.waiterName}
                            </TableCell>

                            <TableCell>
                                {order.createdAt}
                            </TableCell>

                            {onDone && (
                                <TableCell align="center">
                                    <Button
                                        variant="contained"
                                        size="small"
                                        onClick={() => onDone(order.id)}
                                        disabled={order.status === 'Complete'}
                                        sx={{
                                            bgcolor: '#806351',
                                            color: '#FFFFFF',
                                            textTransform: 'none',
                                            borderRadius: '6px',
                                            '&:hover': {
                                                bgcolor: '#A48767',
                                            },
                                        }}
                                    >
                                        Done
                                    </Button>
                                </TableCell>
                            )}
                        </TableRow>
                    ))}

                    {orders.length === 0 && (
                        <TableRow>
                            <TableCell
                                colSpan={onDone ? 9 : 8}
                                align="center"
                            >
                                No orders found.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </TableContainer>
    );
};

export default OrderTableComponent;
