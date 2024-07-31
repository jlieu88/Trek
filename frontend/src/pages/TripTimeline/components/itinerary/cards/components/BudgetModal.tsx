import { Avatar, Button, Group, Modal, Text } from "@mantine/core";
import { useMemo, useState } from 'react';
import {
    MRT_Cell,
    MRT_ColumnDef,
    MRT_Table,
    useMantineReactTable,
} from 'mantine-react-table';
import CurrencyAutocomplete from "@components/input-selects/CurrencyAutocomplete";
import { Budget, GroupMemberBudget } from "@trek-types/trip-item/tripItem";
import { useSocket } from "../../../../../../hooks/UseSocket";
import * as Y from 'yjs';

interface BudgetModalProps {
    /** The name of the Destination */
    name: string;
    budget?: Budget;
    index: number;
    opened: boolean;
    open: () => void;
    close: () => void;
}

interface BudgetRecord {
    name: string;
    profilePicture: string;
    estimatedCost: number;
    actualCost: number;
    payment: number;
}


const BudgetModal: React.FC<BudgetModalProps> = ({ name, budget, opened, index, close }) => {

    const currency = 'CAD';
    const { socket, yarray, ydoc } = useSocket();

    // convert budget to BudgetRecord
    const budgetRecords: BudgetRecord[] = budget?.membersBudget.map((memberBudget: GroupMemberBudget) => {
        return {
            name: memberBudget.member,
            profilePicture: 'https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-3.png',
            estimatedCost: memberBudget.estimated_cost,
            actualCost: memberBudget.cost,
            payment: memberBudget.paid_cost,
        }
    }) || [];

    const columns = useMemo<MRT_ColumnDef<BudgetRecord>[]>(
        () => [
            {
                header: 'Travellor',
                accessorKey: 'name',
                enableEditing: false,
                minSize: 230,
                Cell: ({ cell, row }) => {
                    return (
                        <Group gap="sm">
                            <Avatar size={40} src={row.original.profilePicture} radius={40} />
                            <div>
                                <Text fz="sm" fw={500}>
                                    {cell.getValue<string>()}
                                </Text>
                            </div>
                        </Group>)
                }
            },
            {
                accessorKey: 'estimatedCost',
                header: `Estimated Cost (${currency})`,
                enableEditing: true,
                mantineEditTextInputProps: {
                    type: 'number',
                    rightSection: <Text>{currency}</Text>
                },
                mantineTableHeadCellProps: {
                    align: 'right',
                },
                mantineTableBodyCellProps: {
                    align: 'right',
                }
            },
            {
                accessorKey: 'actualCost',
                header: `Actual Cost (${currency})`,
                enableEditing: true,
                mantineEditTextInputProps: {
                    type: 'number',
                    rightSection: <Text>{currency}</Text>
                },
                mantineTableHeadCellProps: {
                    align: 'right',
                },
                mantineTableBodyCellProps: {
                    align: 'right',
                }
            },
            {
                accessorKey: 'payment',
                header: `Payment (${currency})`,
                enableEditing: true,
                mantineEditTextInputProps: {
                    type: 'number',
                    rightSection: <Text>{currency}</Text>
                },
                mantineTableHeadCellProps: {
                    align: 'right',
                },
                mantineTableBodyCellProps: {
                    align: 'right',
                }
            }
        ],
        [],
    );


    const [tableData, setTableData] = useState<BudgetRecord[]>(() => budgetRecords);

    const handleSaveCell = (cell: MRT_Cell<BudgetRecord>, value: string | number) => {

        console.log(value);
        value = typeof value === 'string' ? parseFloat(value) : value;


        if (cell.column.id === 'estimatedCost' && typeof value === 'number') {
            tableData[cell.row.index]['estimatedCost'] = value;
        } else if (cell.column.id === 'actualCost' && typeof value === 'number') {
            tableData[cell.row.index]['actualCost'] = value;
        } else if (cell.column.id === 'payment' && typeof value === 'number') {
            tableData[cell.row.index]['payment'] = value;
        }
        //send/receive api updates here
        setTableData([...tableData]); //re-render with new data
    };

    const editTextInput = ({ cell }: { cell: MRT_Cell<BudgetRecord> }) => ({
        //onBlur is more efficient, but could use onChange instead
        onBlur: (event: { target: { value: string; }; }) => {
            handleSaveCell(cell, event.target.value);
        },
        variant: 'unstyled', //default for editDisplayMode="table"
    })

    const table = useMantineReactTable({
        columns: columns,
        data: tableData,
        editDisplayMode: "table",
        enableEditing: true,
        enableStickyHeader: true,
        mantineEditTextInputProps: editTextInput,
        enableColumnActions: false,
        enableColumnFilters: false,
        enablePagination: false,
        enableSorting: false,
        mantineTableProps: {
            highlightOnHover: false,
            striped: false,
            withColumnBorders: false,
            withRowBorders: true,
            withTableBorder: false,
        },
        initialState: { density: 'xs' }
    });
    
    const handleSubmit = () => {

        console.log("saving: ", tableData);

        //send/receive api updates here

        // map budgetRecords to GroupMemberBudget
        const groupMemberBudgets: GroupMemberBudget[] = tableData.map((record: BudgetRecord) => {
            return {
                member: record.name,
                estimated_cost: record.estimatedCost,
                cost: record.actualCost,
                paid_cost: record.payment,
            }
        });

        const item = yarray.get(index);

        const newBudget: Budget = {
            currency: currency,
            totalEstimatedCost: groupMemberBudgets.reduce((acc, curr) => acc + curr.estimated_cost, 0),
            totalCost: groupMemberBudgets.reduce((acc, curr) => acc + curr.cost, 0),
            totalPaidCost: groupMemberBudgets.reduce((acc, curr) => acc + curr.paid_cost, 0),
            membersBudget: groupMemberBudgets
        }

        yarray.delete(index, 1);
        yarray.insert(index, [{ ...item, budget: newBudget }]);

        if (socket) {
            socket.emit('updateList', Y.encodeStateAsUpdate(ydoc));
        }


        close();
    }

    const [selecetedCurrency, setSelectedCurrency] = useState<string>('CAD');

    return (
        <>
            <Modal opened={opened} onClose={close} title={`Budget For ${name}`} size={'auto'} centered>

                <MRT_Table table={table} />

                <Group justify="space-between" mt="md">
                    <CurrencyAutocomplete label={"Choose Budget Currency"} value={selecetedCurrency} setValue={setSelectedCurrency} />
                    <Button type="submit" onClick={handleSubmit} variant="filled" color="lime" radius="xl">Set Budget</Button>
                </Group>

            </Modal>
        </>
    );
}

export default BudgetModal;

