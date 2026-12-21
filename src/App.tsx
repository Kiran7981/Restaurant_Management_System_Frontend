
import Box from '@mui/material/Box';

import Top from './components/top';
import RootNavigatorW from './routes/RootNavigatorW';

function App() {
    return (
        <Box className="min-h-screen flex flex-col bg-gray-100">

            {/* Shared Header */}
            <Top className="fixed top-0 left-0 w-full z-50" />

            {/* Main Layout */}
            <Box className="

                flex flex-1
                gap-2 sm:gap-3 md:gap-4
                p-0 sm:p-3 md:p-2
                pt-[120px] sm:pt-[88px] md:pt-[100px]
            ">
                <RootNavigatorW />
            </Box>

        </Box>
    );
}

export default App;
