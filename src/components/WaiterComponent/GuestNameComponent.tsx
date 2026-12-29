
import TextField from '@mui/material/TextField';
import type { Dispatch, SetStateAction } from 'react';

interface GuestNameComponentProps {
    guestName: string;
    setGuestName: Dispatch<SetStateAction<string>>;
}

const GuestNameComponent = ({ guestName, setGuestName }: GuestNameComponentProps) => {
    return (
        <div className="flex flex-col gap-1 w-full min-w-0 sm:max-w-[280px] md:max-w-[320px]">
            <p className="text-[12px] font-medium text-black">
                Guest Name
            </p>

            <TextField
                id="guest-name"
                label="Guest Name"
                variant="outlined"
                fullWidth
                size="small"
                value={guestName}
                onChange={(event) => setGuestName(event.target.value)}
                sx={{
                    height: '40px',
                    bgcolor: '#EAE2DC',
                    borderRadius: '8px',
                    '& .MuiOutlinedInput-root': {
                        height: '40px',
                        borderRadius: '8px',
                        fontSize: '12px',
                    },
                    '& .MuiInputLabel-root': {
                        fontSize: '12px',
                    },
                    '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#B89A78',
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#806351',
                    },
                }}
            />
        </div>
    );
};

export default GuestNameComponent;
