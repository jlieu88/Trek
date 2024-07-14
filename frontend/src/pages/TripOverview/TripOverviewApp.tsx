import { useEffect, useRef } from "react";
import { Box, Image, Text, Title, Grid, Timeline, Spoiler, AspectRatio, Paper, ScrollArea } from "@mantine/core";
import { Carousel } from "@mantine/carousel";
import classes from "./Overview.module.css"
import { IconMapPin, IconMapPinFilled } from "@tabler/icons-react";
import Autoplay from 'embla-carousel-autoplay';
import { AttributionControl, FullscreenControl, Map, Marker } from 'react-map-gl';
import { IconPin } from "@tabler/icons-react";
import StartAreaCard from "../../components/area-card/StartAreaCard";
import AreaCard from "../../components/area-card/AreaCard";
import CostChart, { CostChartProps } from "./components/budget/CostChart";
import PaymentChart from "./components/budget/PaymentChart";
import TripCover from "./components/TripCover";
import { user1, user2, user3 } from "../../types/examples/userExamples";
import { t0 } from "../../types/examples/tripExamples";


const TripOverviewApp = () => {
	/** Set Page Title To "Trip Overview" */
	useEffect(() => {
		document.title = "Trip Overview";
	}, []);

	const autoplay = useRef(Autoplay({ delay: 2000 }));

	/** 
	 * @todo This data should be pulled from the
	 * 		 Redux store or from the backend.
	 */
	const trip = t0;


	const costChartData: CostChartProps = {
		chartName: "Trip Cost",
		legendTitle: "Trip Cost (including estimated)",
		currency: trip.tripBudget.baseCurrency,
		data: trip.tripBudget.tripBudgetCategoriesGroupCost.map(item => ({
			name: item.category,
			value: item.value
		}))
	};


	const slides = trip.photos.map((photo) => (
		<Carousel.Slide key={photo.id}>
			<AspectRatio ratio={1080 / 720} w={"100%"} mx="auto">
				<Image src={photo.url} />
			</AspectRatio>
		</Carousel.Slide>
	));

	const areaCards = trip.areas.map((area) => (
		<Timeline.Item bullet={<IconMapPin size={20} />} lineVariant="dashed">
			<AreaCard area={area} />
		</Timeline.Item>
	));


	return (
		<>
			<Grid m={0} p={0} align="stretch">
				<Grid.Col span={6} p={0}>
					<Paper shadow="xl" h={"100%"} withBorder p={0}>

						<TripCover tripName={trip.name} tripOwner={user1} tripMembers={[user1, user2, user3]} photoUrl={trip.photos[0].url} />


						<Box pt={20} px={30}>
							<Spoiler maxHeight={60} showLabel="Show more" hideLabel="Hide">
								<Text mt={10} size="md">
									{trip.description}
								</Text>
							</Spoiler>
						</Box>

						<Box pt={20} px={30}>
							<Title order={3} pb={10}>Trip Budget</Title>

							<CostChart {...costChartData} />
							<PaymentChart
								currency="CAD"
								data={[
									{ name: 'Paid', value: trip.tripBudget.tripTotalPayments },
									{ name: 'Unpaid', value: trip.tripBudget.tripTotalGroupCost - trip.tripBudget.tripTotalPayments },
								]}
							/>
						</Box>

						{trip.photos.length !== 0 &&
							(<Box pt={20} px={30}>
								<Title order={3} pb={10}>Photos</Title>

								<Carousel
									withIndicators
									slideSize={{ base: '100%', sm: '50%', md: '33.333333%' }}
									loop
									align="start"
									plugins={[autoplay.current]}
									onMouseEnter={autoplay.current.stop}
									onMouseLeave={autoplay.current.reset}
								>
									{slides}
								</Carousel>
							</Box>)}

					</Paper>


				</Grid.Col>

				<Grid.Col span={"auto"} p={0}>
					<Box w={"100%"} h={"400px"}>
						<Map
							reuseMaps
							mapboxAccessToken={import.meta.env.VITE_MAPBOX_ACCESS_TOKEN}
							initialViewState={{
								longitude: -123.1207,
								latitude: 49.2827,
								zoom: 14
							}}
							style={{ width: "100%", height: "100%" }}
							mapStyle="mapbox://styles/mapbox/streets-v9"
							attributionControl={false}
						>


							<Marker longitude={-123.1207} latitude={49.2827} anchor="bottom" >
								<IconPin style={{ width: "30px", height: "30px" }} />
							</Marker>
							<AttributionControl customAttribution="Trek" />


							<FullscreenControl />
						</Map>
					</Box>

					<Box pt={20} px={30} pb={30}>
						<Title order={3}>Trip Locations</Title>

						<ScrollArea.Autosize mah={700} scrollbars="y" mx="auto">


							<Timeline bulletSize={36} lineWidth={2} className={classes.timeline}>

								<Timeline.Item bullet={<IconMapPinFilled size={20} />} lineVariant="dashed">
									<StartAreaCard />
								</Timeline.Item>

								{areaCards}

							</Timeline>
						</ScrollArea.Autosize>
					</Box>


				</Grid.Col>
			</Grid >

		</>
	);
}

export default TripOverviewApp;