import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import Button from '@mui/material/Button';

const ViewAllButton = () => {
    return (
            <Button variant="contained" endIcon={<NavigateNextIcon />}
            sx={{
                height: '32px',
                width: '100%',
                maxWidth: '120px',
                backgroundColor: '#FFFfFF',
                color: '#68432F',
                textTransform: 'none',
                borderRadius: '16px',
                padding: '8px 16px',
                fontSize: '12px',
                '&:hover': {
                    backgroundColor: '#A48767',
                },
                }}
            >
                View All
            </Button>
    );
}   

export default ViewAllButton;