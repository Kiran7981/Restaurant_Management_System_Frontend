
import Box from '@mui/material/Box';

import Top from './components/top';
import RootNavigatorW from './routes/RootNavigatorW';
import rmsfooter from './assets/rmsfooter.png';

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

            <Box className="
                fixed bottom-0 left-0
                w-full h-[60px] sm:h-[50px] md:h-[60px]
                flex justify-end items-center
                z-0
                pointer-events-none
            ">
                <img
                src={rmsfooter}
                alt="Footer"
                className="h-[128px] sm:h-[25px] md:h-[128px] object-contain"
                />
            </Box>

        </Box>
    );
}

export default App;
