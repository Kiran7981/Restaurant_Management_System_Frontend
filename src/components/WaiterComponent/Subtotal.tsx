import { Box, Typography } from '@mui/material';

interface SubtotalComponentProps {
    subtotal: number;
}

const Subtotal = ({ subtotal }: SubtotalComponentProps) => {
    return (
        <Box className="flex justify-between items-center w-full flex-col">
            <Typography
                sx={{
                    fontSize: '14px',
                    fontWeight: 'bold',
                    color: '#68432F',
                }}
            >
                Subtotal
            </Typography>

            <Typography
                sx={{
                    fontSize: '14px',
                    fontWeight: 'bold',
                    color: '#806351',
                }}
            >
                {subtotal.toLocaleString()} MMK
            </Typography>
        </Box>
    );
};

export default Subtotal;