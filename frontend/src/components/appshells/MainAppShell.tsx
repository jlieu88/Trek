import { AppShell, Group, Image } from '@mantine/core';
import { useHeadroom } from '@mantine/hooks';
import TrekLogo from '../../assets/Trek.svg';
import { Outlet } from 'react-router';
import { HeaderUserDropdown } from './components/HeaderUserDropdown';
import { Link } from 'react-router-dom';


function MainAppShell() {
    const pinned = useHeadroom({ fixedAt: 120 });

    return (
        <AppShell header={{ height: 60, collapsed: !pinned, offset: false }} padding="md">
            <AppShell.Header>
                <Group justify="space-between" h="100%">
                    <Group h="100%" px="md">
                        <Link to="/">
                            <Image src={TrekLogo} h="50%" />
                        </Link>
                    </Group>
                    <Group>
                        <HeaderUserDropdown />
                    </Group>
                </Group>
            </AppShell.Header>

            <AppShell.Main>
                <Outlet />
            </AppShell.Main>
        </AppShell>
    );
}

export default MainAppShell;