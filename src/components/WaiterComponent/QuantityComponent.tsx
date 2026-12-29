import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from '@mui/icons-material/Add';

interface QuantityComponentProps {
    min?: number;
    max?: number;
    defaultValue?: number;
    size?: 'small' | 'medium';
    value?: number;
    onChange?: (value: number) => void;
}

const QuantityComponent = ({
    min = 0,
    max = Number.MAX_SAFE_INTEGER,
    defaultValue = 0,
    size = 'medium',
    value,
    onChange,
}: QuantityComponentProps) => {
    const clamp = (value: number) => Math.min(max, Math.max(min, value));
    const [quantity, setQuantity] = useState(String(clamp(value ?? defaultValue)));

    useEffect(() => {
        if (value !== undefined) {
            setQuantity(String(clamp(value)));
        }
    }, [value, min, max]);

    const parsedQuantity = Number(quantity);
    const currentQuantity = Number.isFinite(parsedQuantity)
        ? clamp(parsedQuantity)
        : min;

    const updateQuantity = (value: number) => {
        const nextValue = clamp(value);
        setQuantity(String(nextValue));
        onChange?.(nextValue);
    };

    return (
        <Box
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '100%',
                minWidth: 0,
            }}
        >
            <Button
                aria-label="Decrease quantity"
                disabled={currentQuantity <= min}
                onClick={() => updateQuantity(currentQuantity - 1)}
                size={size}
                sx={{ minWidth: 32 }}
            >
                <RemoveIcon sx={{bgcolor: '#F6F1ED', fontSize:'20px', color:'#887B71'}}/>
            </Button>
            <TextField
                aria-label="Quantity"
                type="number"
                value={quantity}
                onChange={(event) => setQuantity(event.target.value)}
                onBlur={() => updateQuantity(currentQuantity)}
                size={size}
                slotProps={{
                    htmlInput: {
                        min,
                        max,
                        step: 1,
                        'aria-label': 'Quantity',
                    },
                }}
                sx={{
                    width: 64,
                    '& input': {
                        textAlign: 'center',
                        px: 0.5,

                        // Hide up/down arrows
                        '&::-webkit-inner-spin-button, &::-webkit-outer-spin-button': {
                            WebkitAppearance: 'none',
                            margin: 0,
                        },
                        '&': {
                            MozAppearance: 'textfield',
                        },
                    },
                }}
            />
            <Button
                aria-label="Increase quantity"
                disabled={currentQuantity >= max}
                onClick={() => updateQuantity(currentQuantity + 1)}
                size={size}
                sx={{ minWidth: 32 }}
            >
                <AddIcon sx={{bgcolor: '#F6F1ED', fontSize:'20px', color:'#887B71'}}/>
            </Button>
        </Box>
    );
};

export default QuantityComponent;
