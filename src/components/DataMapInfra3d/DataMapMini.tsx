import React, { useState } from 'react';
import { Box, CssBaseline, ThemeProvider } from '@mui/material';
import DataMap from './DataMap';
import theme from '../../theme';

export default function DataMapMini() {
	// The stepper should currently only indicate the last step.
	const [activeStep, setActiveStep] = useState<number>(0);
	const [userActivity, setUserActivity] = useState<boolean>(false);
	const [deletePolygon, setDeletePolygon] = useState<boolean>(false);

	// The polygon points user will add
	const [polygonCordinates, setPolygonCordinates] = useState<Array<any>>([]);

	//zoom of map state
	const [zoom, setZoom] = useState<number>(611);

	return (
		<ThemeProvider theme={theme}>
			<CssBaseline />
			<Box
				sx={{
					width: '100%', height: 'max-h-[400px]',
					flexGrow: 1,
				}}>
				<Box
					sx={{ width: '100%', height: '100%', display: 'flex', flexDirection: { xs: 'column', lg: 'row' }, gap: 3 }}>
					<Box
						className={'dataSelectionMap'}
						sx={{ height: '100%', width: { xs: '100%', lg: '100%' } }}>
						<DataMap
							darkTheme={false}
							deletePolygon={deletePolygon}
							setDeletePolygon={setDeletePolygon}
							userActivity={userActivity}
							setUserActivity={setUserActivity}
							setZoom={setZoom}
							activeStep={activeStep}
							polygonCordinates={polygonCordinates}
							setPolygonCordinates={setPolygonCordinates}
						/>
					</Box>
				</Box>
			</Box>
		</ThemeProvider>
	);
}
