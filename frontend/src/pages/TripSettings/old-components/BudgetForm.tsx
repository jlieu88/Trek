import CurrencyAutocomplete from "@components/input-selects/CurrencyAutocomplete";
import classes from "./Forms.module.css";
import {Box, Button, NumberInput, rem, ThemeIcon, Tooltip} from "@mantine/core";
import {getColorForCategory, getIconForCategory} from "@utils/budget.ts";
import {Dispatch, SetStateAction, useContext, useEffect, useState} from "react";
import Success from "@components/alerts/Success.tsx";
import Failure from "@components/alerts/Failure.tsx";
import {useDispatch, useSelector} from "react-redux";
import {BudgetCategory, Trip} from "@trek-types/trip.ts";
import {putTripAsync} from "../../../redux/trips/thunks.ts";
import {AppDispatch} from "../../../redux/store.ts";
import {UserContext} from "../../../App.tsx";

// Type for categories state
type CategoryState = {
    [key: string]: [number, Dispatch<SetStateAction<number>>];
};

const BudgetForm = () => {

    const userContext = useContext(UserContext);
    const dispatch = useDispatch<AppDispatch>();
    const trip = useSelector((state: {trip: {current: Trip}}) => state.trip.current);
    const token = userContext.token;
    const [activities, setActivities] = useState(0);
    const [accommodation, setAccommodation] = useState(0);
    const [foodAndRestaurants, setFoodAndRestaurants] = useState(0);
    const [transportation, setTransportation] = useState(0);
    const [giftsAndSouvenirs, setGiftsAndSouvenirs] = useState(0);
    const [other, setOther] = useState(0);
    const categories = ['Activities', 'Accommodation', 'Food and Restaurants', 'Transportation', 'Gifts and Souvenirs', 'Other'];

    const getInitialValue = (category: BudgetCategory): number => {
        const categoryCost = trip.budget.tripBudgetCategoriesGroupCost.find(item => item.category === category);
        return categoryCost ? categoryCost.value : 0;
    }
    useEffect(() => {
        setActivities(getInitialValue('Activities'));
        setAccommodation(getInitialValue('Accommodation'));
        setFoodAndRestaurants(getInitialValue('Food and Restaurants'));
        setTransportation(getInitialValue('Transportation'));
        setGiftsAndSouvenirs(getInitialValue('Gifts and Souvenirs'));
        setOther(getInitialValue('Other'));
        setSelectedCurrency(trip.budget.baseCurrency);
    }, [trip])

    const categoryState: CategoryState = {
        'Activities': [activities, setActivities],
        'Accommodation': [accommodation, setAccommodation],
        'Food and Restaurants': [foodAndRestaurants, setFoodAndRestaurants],
        'Transportation': [transportation, setTransportation],
        'Gifts and Souvenirs': [giftsAndSouvenirs, setGiftsAndSouvenirs],
        'Other': [other, setOther]
    }

    const inputs = categories.map(category => {
        const CategoryIcon = getIconForCategory(category);
        const leftSection = (
            <Tooltip label={category}>
                <ThemeIcon color={getColorForCategory(category)} size={24} radius="xl">
                    <CategoryIcon style={{ width: rem(16), height: rem(16) }} />
                </ThemeIcon>
            </Tooltip>
        );
        const[value, setValue] = categoryState[category];
        return (
            <NumberInput
                key={category}
                value={value}
                onChange={(val) => setValue(val as number)}
                label={category}
                leftSection={leftSection}
                className={classes.input}
                placeholder={category}
                style={{width: "50%"}} />
        );
    });

    const generateBudget = () => {
        const tripBudgetCategoriesGroupCost= categories.map(category => ({
            category: category as BudgetCategory,
            value: categoryState[category][0] || 0
        }))

        const tripTotalGroupCost = tripBudgetCategoriesGroupCost.reduce((total, item) => total + item.value, 0)
        return {
            baseCurrency: selectedCurrency,
            tripBudgetCategoriesGroupCost: tripBudgetCategoriesGroupCost,
            tripTotalGroupCost: tripTotalGroupCost,
            tripTotalPayments: trip.budget.tripTotalPayments,
            tripMemberPayments: trip.budget.tripMemberPayments,
            tripMemberSummary: trip.budget.tripMemberSummary,
        }
    }

    function handleSubmit() {
        const budget = generateBudget();
        const toPut: Trip = {
            ...trip,
            budget,

        }
        dispatch(putTripAsync({uuid: trip._id, token: token, trip: toPut})).unwrap()
            .then(() => setSuccess(true))
            .catch(() => setSuccess(false));
    }

    const [selectedCurrency, setSelectedCurrency] = useState('USD');
    const [success, setSuccess] = useState<boolean | null>(null);

    return (
        <>
            {success && <Success msg={<p>Successfully Updated the Budget!</p>} />}
            {success === false && <Failure msg={<p>Failed to Update the Budget.</p>} />}
            <Box className={classes.spacer}>
                <h2 className={classes.title}>Budget</h2>
                <Box className={classes.submitButtonContainer}>
                    <Button variant="outline" color="teal" size="lg" onClick={handleSubmit} className={classes.submitButton}>
                        Update Budget
                    </Button>
                </Box>
                <Box style={{width: "calc(100%)"}}>
                    <CurrencyAutocomplete label="Set Trip Currency" value={selectedCurrency} setValue={setSelectedCurrency} />
                    {inputs}
                </Box>
            </Box>
        </>
    );
}

export default BudgetForm
