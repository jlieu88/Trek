import { Area, Destination } from "./destination";
import { BasicUser } from "./user";
import { UserUploadedImage } from "./userUploadedImage";



export interface BasicTrip {
    name: string;
    tripId: string;
    description: string;
}

export interface Trip extends BasicTrip {
    owenerUser: BasicUser;
    nonOwnerUsers: BasicUser[];
    startDate?: Date;
    endDate?: Date;
    tripBudget: TripBudget;
    items: TripItem[];
    /** General Areas for Overview */
    areas: Area[];
    photos: UserUploadedImage[];
}

export interface TripBudget {
    baseCurrency: string;
    tripBudgetCategoriesGroupCost: {
        category: BudgetCategory,
        value: number
    }[];
    tripTotalGroupCost: number;
    tripTotalPayments: number;
    tripMemberPayments: {
        memberId: string,
        memberName: string,
        value: number
    }[];
}


export interface TripItem {
    tripItemId: string;
    tripItemType: 'destination' | 'transportation';
    /** 0-based trip-item index (0th activity, 1st activity, etc) */
    index: number;
    /** 0-based day (day 0, day 1, ...) */
    day: number;
    /** Optional Date/Times */
    start_time?: Date;
    end_time?: Date;
    /** Duration in seconds */
    duration?: number;
    budget: Budget;
    destination: Destination;
    /** Photos */
    photos: UserUploadedImage[];
}

export type BudgetCategory = "Activities" | "Accommodation" | "Food and Restaurants" | "Transportation" | "Gifts and Souvenirs" | "Other";

export interface Budget {
    /** Currency Code defined by ISO 4217 */
    currency: string;
    category: BudgetCategory;
    totalEstimatedCost: number;
    totalCost: number;
    totalPaidCost: number;
    membersBudget: GroupMemberBudget[];
}

export interface GroupMemberBudget {
    memberId: string;
    memberName: string;
    estimatedCost: number;
    cost: number;
    paidValue: number;
    paymentDate: Date;
    paymentMethod: string;
    paymentBaseCurrencyValue: number;
}