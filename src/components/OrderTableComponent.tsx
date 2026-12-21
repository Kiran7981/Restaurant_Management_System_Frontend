
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Chip from '@mui/material/Chip';

import orderData from '../data/order.json';
import accountData from '../data/account.json';

// Order status type
type OrderStatus = "Served" | "Preparing" | "Complete";

// Order interface
interface Order {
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
}

// Account interface
interface Account {
    id: number;
    name: string;
    username: string;
    email: string;
    phone: string;
    role: "Waiter" | "Manager" | "Admin";
    department: string;
    status: string;
    profileImage: string;
    joinedDate: string;
}

// Convert JSON data to TypeScript types
const orders = orderData as Order[];
const user = accountData as Account;

const OrderTableComponent = () => {

    // Get current account
    const currentUser = user;

    // Filter orders according to account role
    const visibleOrders =
        currentUser.role === "Waiter"
            ? orders.filter(
                (order) => order.waiterId === currentUser.id
            )
            : orders;

    // Get status colors
    const getStatusColor = (status: OrderStatus) => {
        switch (status) {
            case "Preparing":
                return "warning";

            case "Served":
                return "info";

            case "Complete":
                return "success";

            default:
                return "default";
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
                sx={{ minWidth: 850 }}
                aria-label="orders table"
            >

                {/* Table Header */}
                <TableHead>
                    <TableRow>
                        <TableCell>Order ID</TableCell>
                        <TableCell>Table</TableCell>
                        <TableCell>Customer</TableCell>
                        <TableCell align="center">Items</TableCell>
                        <TableCell align="right">Total</TableCell>
                        <TableCell>Status</TableCell>

                        {currentUser.role !== "Waiter" && (
                            <TableCell>Waiter</TableCell>
                        )}

                        <TableCell>Date</TableCell>
                    </TableRow>
                </TableHead>

                {/* Table Body */}
                <TableBody>
                    {visibleOrders.map((order) => (
                        <TableRow
                            key={order.id}
                            hover
                        >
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

                            {currentUser.role !== "Waiter" && (
                                <TableCell>
                                    {order.waiterName}
                                </TableCell>
                            )}

                            <TableCell>
                                {order.createdAt}
                            </TableCell>
                        </TableRow>
                    ))}

                    {/* No Orders Message */}
                    {visibleOrders.length === 0 && (
                        <TableRow>
                            <TableCell
                                colSpan={
                                    currentUser.role === "Waiter" ? 7 : 8
                                }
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
