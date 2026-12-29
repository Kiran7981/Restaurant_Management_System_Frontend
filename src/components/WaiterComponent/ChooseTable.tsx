import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import type { SelectChangeEvent } from '@mui/material/Select';

import tableData from '../../data/table.json';
import type { Dispatch, SetStateAction } from 'react';

interface Table {
    id: number;
    tableNumber: string;
    seats: number;
    status: 'Available' | 'Busy';
}

const tables = tableData as Table[];

interface ChooseTableProps {
    selectedTable: string;
    setSelectedTable: Dispatch<SetStateAction<string>>;
}

const ChooseTable = ({ selectedTable, setSelectedTable }: ChooseTableProps) => {
    const handleChange = (event: SelectChangeEvent) => {
        setSelectedTable(event.target.value);
    };

    return (
        <div className="flex flex-col gap-1 w-full min-w-0 sm:max-w-[280px] md:max-w-[320px]">
            <p className="text-[12px] font-medium text-black">Table</p>
            <FormControl
                variant="outlined"
                fullWidth
                className="w-full sm:w-auto "
                sx={{
                    bgcolor: '#EAE2DC',
                    height: '40px',
                    borderRadius: '8px',
                    '& .MuiOutlinedInput-root': {
                        height: '40px',
                        borderRadius: '8px',
                    },
                    '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#B89A78',
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#806351',
                    },
                }}
            >
                <InputLabel
                    id="choose-table-label"
                    sx={{
                        fontSize: '12px',
                        color: '#000000',
                        '&.MuiInputLabel-shrink': {
                            fontSize: '12px',
                        },
                    }}
                >
                    Choose Table
                </InputLabel>

                <Select
                    labelId="choose-table-label"
                    id="choose-table"
                    value={selectedTable}
                    onChange={handleChange}
                    label="Choose Table"
                    sx={{
                        fontSize: '12px',
                        '& .MuiSelect-select': {
                            display: 'flex',
                            alignItems: 'center',
                            minHeight: 'unset',
                            py: 0,
                        },
                    }}
                    MenuProps={{
                            sx: {
                                maxHeight: 250,
                                borderRadius: '8px',
                            },
                    }}
                >
                    {tables.map((table) => (
                        <MenuItem
                            key={table.id}
                            value={String(table.id)}
                            disabled={table.status !== 'Available'}
                            sx={{ fontSize: '12px' }}
                        >
                            {table.tableNumber} - {table.seats} Seats ({table.status})
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
        </div>
    );
};

export default ChooseTable;
