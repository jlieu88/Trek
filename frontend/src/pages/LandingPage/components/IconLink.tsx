import {ActionIcon} from "@mantine/core";

const IconLink = ({ href, LinkIcon }) => {
	return (
		<div className="p-1">
			<ActionIcon
				color="teal"
				component="a"
				href={href}
				target="_blank"
				rel="noopener noreferrer"
			>
				<LinkIcon />
			</ActionIcon>
		</div>

	);
}

export default IconLink;