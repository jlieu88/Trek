import { TripBudget, TripItem, Trip } from "../trip";
import { p0, p1, ar0, ar1, ar2 } from "./destinationExamples";
import { user1, user2, user3 } from "./userExamples";
import { userUploadedImage0, userUploadedImage1, userUploadedImage2, userUploadedImage3, userUploadedImage4 } from "./userUploadedImageExamples";


const tripBudget: TripBudget = {
    baseCurrency: "CAD",
    tripBudgetCategoriesGroupCost: [
        { category: "Activities", value: 500 },
        { category: "Accommodation", value: 1000 },
        { category: "Food and Restaurants", value: 300 },
        { category: "Transportation", value: 200 },
        { category: "Gifts and Souvenirs", value: 100 },
        { category: "Other", value: 50 }
    ],
    tripTotalGroupCost: 2150,
    tripTotalPayments: 2150,
    tripMemberPayments: [
        { memberId: user1.id, memberName: user1.name, value: 1000 },
        { memberId: user2.id, memberName: user2.name, value: 750 },
        { memberId: user3.id, memberName: user3.name, value: 400 }
    ]
};

const tripItems: TripItem[] = [
    {
        tripItemId: "item1",
        tripItemType: 'destination',
        index: 0,
        day: 0,
        start_time: new Date("2024-07-01T10:00:00Z"),
        end_time: new Date("2024-07-01T12:00:00Z"),
        duration: 7200,
        budget: {
            currency: "CAD",
            category: "Activities",
            totalEstimatedCost: 100,
            totalCost: 100,
            totalPaidCost: 100,
            membersBudget: [
                { memberId: user1.id, memberName: user1.name, estimatedCost: 50, cost: 50, paidValue: 50, paymentDate: new Date("2024-06-30"), paymentMethod: "Credit Card", paymentBaseCurrencyValue: 50 },
                { memberId: user2.id, memberName: user2.name, estimatedCost: 50, cost: 50, paidValue: 50, paymentDate: new Date("2024-06-30"), paymentMethod: "Credit Card", paymentBaseCurrencyValue: 50 }
            ]
        },
        destination: p0,
        photos: []
    },
    {
        tripItemId: "item2",
        tripItemType: 'destination',
        index: 1,
        day: 0,
        start_time: new Date("2024-07-01T14:00:00Z"),
        end_time: new Date("2024-07-01T16:00:00Z"),
        duration: 7200,
        budget: {
            currency: "CAD",
            category: "Activities",
            totalEstimatedCost: 100,
            totalCost: 100,
            totalPaidCost: 100,
            membersBudget: [
                { memberId: user2.id, memberName: user2.name, estimatedCost: 50, cost: 50, paidValue: 50, paymentDate: new Date("2024-06-30"), paymentMethod: "Credit Card", paymentBaseCurrencyValue: 50 },
                { memberId: user3.id, memberName: user3.name, estimatedCost: 50, cost: 50, paidValue: 50, paymentDate: new Date("2024-06-30"), paymentMethod: "Credit Card", paymentBaseCurrencyValue: 50 }
            ]
        },
        destination: p1,
        photos: []
    }
];

export const t0: Trip = {
    name: "Vancouver Adventure",
    tripId: "123e4567-e89b-12d3-a456-426614174002",
    description: "An exciting trip exploring the best spots in Vancouver.",
    owenerUser: user1,
    nonOwnerUsers: [user2, user3],
    startDate: new Date("2024-07-01"),
    endDate: new Date("2024-07-05"),
    tripBudget: tripBudget,
    items: tripItems,
    areas: [ar0, ar1, ar2],
    photos: [userUploadedImage0, userUploadedImage1, userUploadedImage2, userUploadedImage3, userUploadedImage4]
};