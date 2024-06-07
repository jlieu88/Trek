import React, { useState } from 'react';
import { AppShell, Burger, Group, ScrollArea, Skeleton } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import TrekLogo from '../../assets/Trek.svg';
import { IconUser, IconSparkles, IconSettings, IconLogout } from '@tabler/icons-react';
import classes from './NavbarSimple.module.css';
import UserButton from './components/UserButton';
import { Outlet, Link } from 'react-router-dom';


const SettingsAppShell = () => {
    const [opened, { toggle }] = useDisclosure();
    const [active, setActive] = useState('Billing');


    const data = [
        { link: '/settings/profile', label: 'Public Profile', icon: IconUser },
        { link: '/settings/experience', label: 'Experience', icon: IconSparkles },
        { link: '/settings/account', label: 'Account', icon: IconSettings }
    ];

    const links = data.map((item) => (
        <Link
            className={classes.link}
            data-active={item.label === active || undefined}
            to={item.link}
            key={item.label}
            onClick={(event) => {
                setActive(item.label);
            }}
        >
            <item.icon className={classes.linkIcon} stroke={1.5} />
            <span>{item.label}</span>
        </Link>
    ));

    return (
        <AppShell
            header={{ height: 60 }}
            navbar={{ width: 300, breakpoint: 'sm', collapsed: { mobile: !opened } }}
            padding="md"
        >
            <AppShell.Header>
                <Group h="100%" px="md">
                    <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
                    <img src={TrekLogo} style={{ height: "50%" }} />
                </Group>
            </AppShell.Header>
            <AppShell.Navbar p="md">
                <AppShell.Section>
                    <UserButton />
                </AppShell.Section>
                <AppShell.Section grow my="md" component={ScrollArea}>
                    {links}
                </AppShell.Section>
                <AppShell.Section>
                    <div className={classes.footer}>
                        <a href="#" className={classes.link} onClick={(event) => event.preventDefault()}>
                            <IconLogout className={classes.linkIcon} stroke={1.5} />
                            <span>Logout</span>
                        </a>
                    </div>
                </AppShell.Section>
            </AppShell.Navbar>
            <AppShell.Main>
                <Outlet />
            </AppShell.Main>
        </AppShell>
    );
}

export default SettingsAppShell;
