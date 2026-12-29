
import TextField from '@mui/material/TextField';
import type { Dispatch, SetStateAction } from 'react';

interface GuestRequestComponentProps {
    guestRequest: string;
    setGuestRequest: Dispatch<SetStateAction<string>>;
}

const GuestRequestComponent = ({ guestRequest, setGuestRequest }: GuestRequestComponentProps) => {
    return (
        <div className="flex flex-col gap-1 w-full p-'20px' ">
            <p className="text-[12px] font-medium text-black">
                Guest Request
            </p>

            <TextField
                id="guest-name"
                label="Guest Request"
                variant="outlined"
                fullWidth
                size="small"
                value={guestRequest}
                onChange={(event) => setGuestRequest(event.target.value)}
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

export default GuestRequestComponent;
