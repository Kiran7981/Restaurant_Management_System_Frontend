import { Typography } from "@mui/material"

const ItemAndQuantity = () => {
    return(
        <div className="flex items-center justify-between flex-row">
            <Typography component="h2"
                    sx={{ fontWeight: 'bold', fontSize: '12px' }}>
                Menu Items
            </Typography>
            <Typography component="h2"
                    sx={{ fontWeight: 'bold', fontSize: '12px' }}>
                Quantity
            </Typography>
        </div>
    )
}
export default ItemAndQuantity;