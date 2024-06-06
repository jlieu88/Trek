import { Box } from '@mantine/core';

interface Props {
    showImage?: boolean
}

const EditorSidebar = (props: Props) => {
    
    return (
        <Box bg="red.5" my="xl" component="a" href="/">
          My component
          <p>{JSON.stringify(props)}</p>
        </Box>
      );
};

export default EditorSidebar;
