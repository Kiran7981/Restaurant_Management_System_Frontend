import OrderIcon from '@mui/icons-material/RestaurantMenu';

const OrdersComponent = () => {
    return (
            <div className="h-[100px] w-[260px] justify-center text-black px-4 py-2 flex items-center gap-2 ">
                <OrderIcon
                    sx={{ fontSize: 40 }}
                    className="text-[#806351] mt-2"
                />
                <div className="flex flex-col">
                    <span className="text-[24px] font-bold">
                        Orders
                    </span>
                    <span className="text-[12px] text-gray-600">
                        Welcome to the Orders page!
                    </span>
                </div>
            </div>
    );
}
 export default OrdersComponent;