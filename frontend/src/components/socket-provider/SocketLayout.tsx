import React from 'react';
import { Outlet, useParams } from 'react-router-dom';
import { SocketProvider } from './TripItemSocketProvider';

const SocketLayout: React.FC = () => {

    const { uuid } = useParams<{ uuid: string }>();

    if (!uuid) {
        throw new Error('No UUID provided');
    }
    return (
        <SocketProvider url="http://localhost:3000/tripItemCollaboration" room={uuid}>
            <Outlet />
        </SocketProvider>
    );
}

export default SocketLayout;
